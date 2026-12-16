/**
 * Token usage that the manual AI SDK wrapper puts on its span, for a Claude call that uses the prompt cache.
 *
 * From AI SDK 6 on, `usage.inputTokens` is the TOTAL input (uncached + cache reads + cache writes) and the
 * split is in `usage.inputTokenDetails`. The wrapper sent the total, no cache writes, and on AI SDK 7 no cache
 * reads. `gen_ai.usage.input_tokens` stays the total; the reads go in `cached_input_tokens` and the writes in
 * `cache_creation_input_tokens`, the names the OpenAI and Anthropic wrappers already send.
 *
 * Call: 2,000 uncached + 50,000 cache read + 10,000 cache write = 62,000 input, 300 output.
 */

import { InMemorySpanExporter } from "@opentelemetry/sdk-trace-base";
import { NodeTracerProvider, SimpleSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { MockLanguageModelV4 } from "ai/test";
import { beforeEach, describe, expect, it, vi } from "vitest";

const exporter = new InMemorySpanExporter();
const provider = new NodeTracerProvider({ spanProcessors: [new SimpleSpanProcessor(exporter)] });

vi.mock("../../src/tracing/tracing", () => ({
    initializeTracing: vi.fn(),
    getPaidTracerProvider: vi.fn(() => provider),
    getToken: vi.fn(() => "test-api-key"),
    getPaidTracer: vi.fn(() => provider.getTracer("paid.node")),
    logger: { info: vi.fn(), debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

// What `generateText` returns as `usage` in AI SDK 6.0.342 (copied from a run with a mocked model).
const usageV6 = {
    inputTokens: 62000,
    inputTokenDetails: { noCacheTokens: 2000, cacheReadTokens: 50000, cacheWriteTokens: 10000 },
    outputTokens: 300,
    outputTokenDetails: { textTokens: 300, reasoningTokens: 0 },
    totalTokens: 62300,
    cachedInputTokens: 50000,
};

// Loaded after vi.resetModules(), so the wrapper and the tracing context come from the same module graph.
async function callWrapper(params: Record<string, unknown>): Promise<Record<string, unknown>> {
    const { generateText } = await import("../../src/tracing/wrappers/vercelAIWrapper");
    const { runWithTracingContext } = await import("../../src/tracing/tracingContext");
    await runWithTracingContext({ externalCustomerId: "cust-1" }, async () => {
        await generateText(params as never);
    });
    const span = exporter.getFinishedSpans().find((s) => s.name.includes("generateText"));
    expect(span).toBeDefined();
    return span?.attributes ?? {};
}

describe("vercelAIWrapper cache usage", () => {
    beforeEach(() => {
        exporter.reset();
        vi.resetModules();
        vi.doUnmock("ai");
    });

    it("AI SDK 7: sends the cache reads and writes from inputTokenDetails", async () => {
        const model = new MockLanguageModelV4({
            provider: "anthropic.messages",
            modelId: "claude-sonnet-4-5",
            doGenerate: async () => ({
                content: [{ type: "text", text: "ok" }],
                finishReason: { unified: "stop", raw: "end_turn" },
                usage: {
                    inputTokens: { total: 62000, noCache: 2000, cacheRead: 50000, cacheWrite: 10000 },
                    outputTokens: { total: 300, text: 300, reasoning: 0 },
                },
                warnings: [],
            }),
        });
        const attrs = await callWrapper({ model, prompt: "hi" });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(62000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBe(10000);
        expect(attrs["gen_ai.usage.output_tokens"]).toBe(300);
    });

    it("AI SDK 6: sends the cache writes the wrapper dropped", async () => {
        vi.doMock("ai", async (importOriginal) => ({
            ...(await importOriginal<typeof import("ai")>()),
            generateText: vi.fn(async () => ({
                text: "ok",
                usage: usageV6,
                response: { modelId: "claude-sonnet-4-5" },
            })),
        }));
        const attrs = await callWrapper({
            model: { provider: "anthropic.messages", modelId: "claude-sonnet-4-5" } as never,
            prompt: "hi",
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(62000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBe(10000);
    });

    it("AI SDK 6, provider without noCacheTokens: the cache counts are still sent", async () => {
        vi.doMock("ai", async (importOriginal) => ({
            ...(await importOriginal<typeof import("ai")>()),
            generateText: vi.fn(async () => ({
                text: "ok",
                usage: {
                    ...usageV6,
                    inputTokenDetails: { noCacheTokens: undefined, cacheReadTokens: 50000, cacheWriteTokens: 10000 },
                },
            })),
        }));
        const attrs = await callWrapper({
            model: { provider: "anthropic.messages", modelId: "claude-sonnet-4-5" } as never,
            prompt: "hi",
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(62000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
        expect(attrs["gen_ai.usage.cache_creation_input_tokens"]).toBe(10000);
    });

    it("a call without cache keeps input_tokens as the AI SDK reports it", async () => {
        vi.doMock("ai", async (importOriginal) => ({
            ...(await importOriginal<typeof import("ai")>()),
            generateText: vi.fn(async () => ({
                text: "ok",
                usage: {
                    inputTokens: 100,
                    inputTokenDetails: { noCacheTokens: 100, cacheReadTokens: 0, cacheWriteTokens: 0 },
                    outputTokens: 20,
                },
            })),
        }));
        const attrs = await callWrapper({
            model: { provider: "openai", modelId: "gpt-4o-mini" } as never,
            prompt: "hi",
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(100);
    });

    it("AI SDK 4 and 5 usage objects are unchanged", async () => {
        vi.doMock("ai", async (importOriginal) => ({
            ...(await importOriginal<typeof import("ai")>()),
            generateText: vi.fn(async () => ({
                text: "ok",
                usage: { inputTokens: 2000, outputTokens: 300, cachedInputTokens: 50000 },
            })),
        }));
        const attrs = await callWrapper({
            model: { provider: "anthropic.messages", modelId: "claude-sonnet-4-5" } as never,
            prompt: "hi",
        });
        expect(attrs["gen_ai.usage.input_tokens"]).toBe(2000);
        expect(attrs["gen_ai.usage.cached_input_tokens"]).toBe(50000);
    });
});
