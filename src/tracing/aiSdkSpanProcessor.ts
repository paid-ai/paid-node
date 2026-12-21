/**
 * AI SDK Span Processor
 *
 * Adds billing attribution and maps AI SDK attributes to GenAI semantic conventions.
 * https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-spans/
 *
 * Note: Attribute mapping is done in onEnd() because AI SDK sets usage attributes
 * (like ai.usage.promptTokens) AFTER the API call completes, not at span start.
 */

import type { Context } from "@opentelemetry/api";
import type { SpanProcessor, Span, ReadableSpan } from "@opentelemetry/sdk-trace-base";
import { getTracingContext } from "./tracingContext.js";

// AI SDK -> GenAI attribute mapping (essential for billing)
// Supports both AI SDK v4 (promptTokens/completionTokens) and v5 (inputTokens/outputTokens)
const ATTRIBUTE_MAP: Record<string, string> = {
    "ai.model.id": "gen_ai.request.model",
    "ai.model.provider": "gen_ai.system",
    "ai.usage.promptTokens": "gen_ai.usage.input_tokens",
    "ai.usage.completionTokens": "gen_ai.usage.output_tokens",
    "ai.usage.inputTokens": "gen_ai.usage.input_tokens",
    "ai.usage.outputTokens": "gen_ai.usage.output_tokens",
    "ai.response.model": "gen_ai.response.model",
    "ai.response.id": "gen_ai.response.id",
};

function isAISDKSpan(span: ReadableSpan): boolean {
    const attrs = span.attributes;
    const name = span.name.toLowerCase();

    // The AI SDK emits two spans per call: an outer wrapper (e.g. ai.generateObject)
    // and an inner span that actually hits the provider (e.g. ai.generateObject.doGenerate).
    // Both carry identical token usage attributes, so processing both double-counts costs.
    //
    // We can't use attribute presence to distinguish them — outer and inner spans share
    // the same base attributes (ai.model.id, ai.model.provider), and response-model
    // attributes are only set on LLM inner spans, not embedding inner spans (doEmbed).
    //
    // The AI SDK's naming convention for inner (provider-call) spans is to include a
    // ".do" segment in the operationId (doGenerate, doStream, doEmbed). This is the
    // SDK's structural contract for separating orchestration from provider calls, and
    // is the only reliable discriminator that works across all operation types (LLM,
    // embedding) and telemetry formats (modern GenAI semconv, legacy LegacyOpenTelemetry).
    const operationId = attrs["ai.operationId"];
    if (typeof operationId === "string" && !operationId.includes(".do")) {
        return false;
    }

    // Check for AI SDK specific attributes (most reliable)
    // Also check span name - account for PaidSpanProcessor prefix (paid.trace.ai.xxx)
    return !!(
        attrs["ai.model.id"] ||
        attrs["ai.model.provider"] ||
        attrs["ai.operationId"] ||
        name.startsWith("ai.") ||
        name.includes(".ai.")
    );
}

export class AISDKSpanProcessor implements SpanProcessor {
    onStart(span: Span, _parentContext?: Context): void {
        const { externalCustomerId, externalProductId } = getTracingContext();

        // Add billing attribution to all spans in trace context
        // These are available immediately from our tracing context
        if (externalCustomerId) {
            span.setAttribute("external_customer_id", externalCustomerId);
        }
        if (externalProductId) {
            span.setAttribute("external_agent_id", externalProductId);
        }
    }

    onEnd(span: ReadableSpan): void {
        // Only process AI SDK spans
        if (!isAISDKSpan(span)) {
            return;
        }

        // In JS/TS, ReadableSpan.attributes is readonly but the object itself is mutable
        // This is similar to Python's object.__setattr__ hack but simpler
        const attrs = span.attributes as Record<string, unknown>;

        // Map AI SDK attributes to GenAI format
        for (const [aiKey, genAiKey] of Object.entries(ATTRIBUTE_MAP)) {
            if (attrs[aiKey] !== undefined) {
                attrs[genAiKey] = attrs[aiKey];
            }
        }

        // From AI SDK 6, ai.usage.inputTokens is the total (uncached + cache reads + cache writes) and the split
        // is in ai.usage.inputTokenDetails.*. input_tokens stays the total; send the cache counts in their own
        // fields, with the names the OpenAI and Anthropic wrappers use.
        const cacheReadTokens = attrs["ai.usage.inputTokenDetails.cacheReadTokens"];
        const cacheWriteTokens = attrs["ai.usage.inputTokenDetails.cacheWriteTokens"];
        if (cacheReadTokens !== undefined) {
            attrs["gen_ai.usage.cached_input_tokens"] = cacheReadTokens;
        }
        if (cacheWriteTokens !== undefined) {
            attrs["gen_ai.usage.cache_creation_input_tokens"] = cacheWriteTokens;
        }

        // Calculate total tokens if we have input and output
        // Support both AI SDK v4 (promptTokens) and v5 (inputTokens)
        const inputTokens = (attrs["ai.usage.promptTokens"] ?? attrs["ai.usage.inputTokens"]) as number | undefined;
        const outputTokens = (attrs["ai.usage.completionTokens"] ?? attrs["ai.usage.outputTokens"]) as number | undefined;
        if (inputTokens !== undefined && outputTokens !== undefined) {
            attrs["gen_ai.usage.total_tokens"] = inputTokens + outputTokens;
        }

        // Set event_name for billing
        const name = span.name.toLowerCase();
        attrs["event_name"] = name.includes("embed") ? "embedding" : "llm";

        // Add span name prefix and signal suffix for collector
        // SpanImpl.name is a regular property, so we can modify it directly
        let finalName = span.name;
        if (!finalName.startsWith("paid.trace.")) {
            finalName = `paid.trace.${finalName}`;
        }
        (span as { name: string }).name = finalName;
    }

    async shutdown(): Promise<void> { }
    async forceFlush(): Promise<void> { }
}
