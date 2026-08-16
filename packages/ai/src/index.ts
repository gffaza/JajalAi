export interface AITextInput {
  prompt: string;
  system?: string;
  maxTokens?: number;
  temperature?: number;
  experimentId?: string;
  userId?: string;
}

export interface AITextOutput {
  text: string;
  model: string;
  provider: string;
  inputTokens?: number;
  outputTokens?: number;
  estimatedCostUsd?: number;
}

export interface AIProvider {
  generateText(input: AITextInput): Promise<AITextOutput>;
}

/** Lightweight cost event — no dashboard required. */
export interface AiCostRecord {
  experimentId?: string;
  provider: string;
  model: string;
  estimatedCostUsd: number;
  inputTokens?: number;
  outputTokens?: number;
  at: string;
}

export type AiCostRecorder = (record: AiCostRecord) => void;

const costLog: AiCostRecord[] = [];
let externalRecorder: AiCostRecorder | null = null;

export function setAiCostRecorder(recorder: AiCostRecorder | null): void {
  externalRecorder = recorder;
}

export function recordAiCost(
  input: Omit<AiCostRecord, "at"> & { at?: string },
): AiCostRecord {
  const record: AiCostRecord = {
    experimentId: input.experimentId,
    provider: input.provider,
    model: input.model,
    estimatedCostUsd: input.estimatedCostUsd,
    inputTokens: input.inputTokens,
    outputTokens: input.outputTokens,
    at: input.at ?? new Date().toISOString(),
  };
  costLog.push(record);
  externalRecorder?.(record);
  return record;
}

export function getAiCostRecords(): readonly AiCostRecord[] {
  return costLog;
}

export function __resetAiCostLogForTests(): void {
  costLog.length = 0;
  externalRecorder = null;
}

export class AIError extends Error {
  constructor(
    message: string,
    readonly code:
      | "not_configured"
      | "input_too_large"
      | "timeout"
      | "provider_error"
      | "budget_exceeded",
  ) {
    super(message);
    this.name = "AIError";
  }
}

const DEFAULT_MAX_PROMPT_CHARS = 4_000;
const DEFAULT_MAX_TOKENS = 512;

function estimateCostUsd(
  model: string,
  inputTokens: number,
  outputTokens: number,
): number {
  const inputPer1k = model.includes("gpt-4o") ? 0.00015 : 0.0005;
  const outputPer1k = model.includes("gpt-4o") ? 0.0006 : 0.0015;
  return (inputTokens / 1000) * inputPer1k + (outputTokens / 1000) * outputPer1k;
}

export class OpenAICompatibleProvider implements AIProvider {
  readonly providerName = "openai-compatible";

  constructor(
    private readonly apiKey: string,
    private readonly baseUrl: string,
    private readonly model: string,
  ) {}

  async generateText(input: AITextInput): Promise<AITextOutput> {
    if (input.prompt.length > DEFAULT_MAX_PROMPT_CHARS) {
      throw new AIError("Prompt exceeds max input length", "input_too_large");
    }

    const maxTokens = Math.min(
      input.maxTokens ?? DEFAULT_MAX_TOKENS,
      DEFAULT_MAX_TOKENS,
    );

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);

    try {
      const res = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: this.model,
          max_tokens: maxTokens,
          temperature: input.temperature ?? 0.7,
          messages: [
            ...(input.system
              ? [{ role: "system", content: input.system }]
              : []),
            { role: "user", content: input.prompt },
          ],
        }),
      });

      if (!res.ok) {
        throw new AIError(`Provider returned ${res.status}`, "provider_error");
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
        usage?: { prompt_tokens?: number; completion_tokens?: number };
        model?: string;
      };

      const text = data.choices?.[0]?.message?.content?.trim() ?? "";
      const inputTokens = data.usage?.prompt_tokens ?? 0;
      const outputTokens = data.usage?.completion_tokens ?? 0;
      const model = data.model ?? this.model;
      const estimatedCostUsd = estimateCostUsd(model, inputTokens, outputTokens);

      recordAiCost({
        experimentId: input.experimentId,
        provider: this.providerName,
        model,
        estimatedCostUsd,
        inputTokens,
        outputTokens,
      });

      return {
        text,
        model,
        provider: this.providerName,
        inputTokens,
        outputTokens,
        estimatedCostUsd,
      };
    } catch (err) {
      if (err instanceof AIError) throw err;
      if (err instanceof Error && err.name === "AbortError") {
        throw new AIError("AI request timed out", "timeout");
      }
      throw new AIError("AI provider request failed", "provider_error");
    } finally {
      clearTimeout(timeout);
    }
  }
}

export class NoopAIProvider implements AIProvider {
  readonly providerName = "noop";

  async generateText(input: AITextInput): Promise<AITextOutput> {
    const output: AITextOutput = {
      text: `[AI not configured] Echo: ${input.prompt.slice(0, 120)}`,
      model: "noop",
      provider: this.providerName,
      inputTokens: 0,
      outputTokens: 0,
      estimatedCostUsd: 0,
    };
    recordAiCost({
      experimentId: input.experimentId,
      provider: this.providerName,
      model: output.model,
      estimatedCostUsd: 0,
      inputTokens: 0,
      outputTokens: 0,
    });
    return output;
  }
}

let provider: AIProvider | null = null;

export function getAIProvider(): AIProvider {
  if (provider) return provider;

  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  provider = apiKey
    ? new OpenAICompatibleProvider(apiKey, baseUrl, model)
    : new NoopAIProvider();

  return provider;
}

export function __resetAIProviderForTests(): void {
  provider = null;
}
