/**
 * Token usage that AISDKSpanProcessor exports for a Claude call that uses the prompt cache.
 *
 * From AI SDK 6, `ai.usage.inputTokens` is the TOTAL input (uncached + cache reads + cache writes) and the
 * split is in `ai.usage.inputTokenDetails.*`. The processor copied the total and none of the cache counts.
 * `gen_ai.usage.input_tokens` stays the total; the reads go in `cached_input_tokens` and the writes in
 * `cache_creation_input_tokens`, the names the OpenAI and Anthropic wrappers already send.
 *
 * Span attributes below are copied from a run of ai@6.0.342 with a mocked model:
 * 2,000 uncached + 50,000 cache read + 10,000 cache write = 62,000 input, 300 output.
 */

import { InMemorySpanExporter } from "@opentelemetry/sdk-trace-base";
import { NodeTracerProvider, SimpleSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { beforeEach, describe, expect, it } from "vitest";
import { AISDKSpanProcessor } from "../../src/tracing/aiSdkSpanProcessor";

const exporter = new InMemorySpanExporter();
const provider = new NodeTracerProvider({
    spanProcessors: [new AISDKSpanProcessor(), new SimpleSpanProcessor(exporter)],
});
const tracer = provider.getTracer("test");

const v6Call = {
    "operation.name": "ai.generateText.doGenerate",
    "ai.operationId": "ai.generateText.doGenerate",
    "ai.model.provider": "anthropic.messages",
    "ai.model.id": "claude-sonnet-4-5",
    "ai.response.model": "claude-sonnet-4-5",
    "ai.usage.inputTokens": 62000,
    "ai.usage.inputTokenDetails.noCacheTokens": 2000,
    "ai.usage.inputTokenDetails.cacheReadTokens": 50000,
    "ai.usage.inputTokenDetails.cacheWriteTokens": 10000,
    "ai.usage.outputTokens": 300,
    "ai.usage.totalTokens": 62300,
    "ai.usage.cachedInputTokens": 50000,
};

function exportSpan(name: string, attributes: Record<string, string | number>) {
    tracer.startSpan(name, { attributes }).end();
    const spans = exporter.getFinishedSpans();
    expect(spans).toHaveLength(1);
    return spans[0].attributes;
}

describe("AISDKSpanProcessor cache usage", () => {
    beforeEach(() => exporter.reset());

    it("AI SDK 6: input_tokens stays the total, the cache reads and writes are sent", () => {
        const attrs = exportSpan("ai.generateText.doGenerate", v6Call);
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(62000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBe(10000);
        expect(attrs["gen_ai.usage.output_tokens"]).toBe(300);
    });

    it("AI SDK 6, provider without noCacheTokens: the cache counts are still sent", () => {
        const { "ai.usage.inputTokenDetails.noCacheTokens": _unused, ...withoutNoCache } = v6Call;
        const attrs = exportSpan("ai.generateText.doGenerate", withoutNoCache);
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(62000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBe(10000);
    });

    it("keeps gen_ai.usage.total_tokens as the real total", () => {
        const attrs = exportSpan("ai.generateText.doGenerate", v6Call);
        expect(attrs["gen_ai.usage.total_tokens"]).toBe(62300);
    });

    it("a call without cache keeps input_tokens as the AI SDK reports it", () => {
        const attrs = exportSpan("ai.generateText.doGenerate", {
            ...v6Call,
            "ai.usage.inputTokens": 100,
            "ai.usage.inputTokenDetails.noCacheTokens": 100,
            "ai.usage.inputTokenDetails.cacheReadTokens": 0,
            "ai.usage.inputTokenDetails.cacheWriteTokens": 0,
            "ai.usage.cachedInputTokens": 0,
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(100);
    });

    it("AI SDK 4 and 5 spans (no inputTokenDetails) are unchanged", () => {
        const attrs = exportSpan("ai.generateText.doGenerate", {
            "ai.operationId": "ai.generateText.doGenerate",
            "ai.model.provider": "anthropic.messages",
            "ai.model.id": "claude-sonnet-4-5",
            "ai.usage.inputTokens": 2000,
            "ai.usage.outputTokens": 300,
            "ai.usage.cachedInputTokens": 50000,
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(2000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBeUndefined();
    });
});
