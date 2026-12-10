// A small client for the model endpoint (Messages API format). It's finished: you don't need to
// change it. It sends one request and returns the reply's content blocks, text and stop reason.
//   POST {baseUrl}/v1/messages
//   headers: x-api-key, anthropic-version: 2023-06-01, content-type: application/json

export const API_VERSION = "2023-06-01";
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const DEFAULT_MAX_TOKENS = 1024;
export const DEFAULT_TIMEOUT_MS = 30_000;

export interface ModelOptions {
  baseUrl: string;
  apiKey: string;
  model?: string;
  maxTokens?: number;
  timeoutMs?: number;
}

export interface TextBlock {
  type: "text";
  text: string;
}
export interface ToolUseBlock {
  type: "tool_use";
  id: string;
  name: string;
  input: unknown;
}
export interface ToolResultBlock {
  type: "tool_result";
  tool_use_id: string;
  content: string;
  is_error?: boolean;
}
export type ContentBlock = TextBlock | ToolUseBlock | ToolResultBlock;

export interface Message {
  role: "user" | "assistant";
  content: string | ContentBlock[];
}

/** A tool as the model sees it: no code, just its name, purpose and input schema. */
export interface ToolDefinition {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
}

export interface ModelRequest {
  system?: string;
  messages: Message[];
  tools?: ToolDefinition[];
}

export interface ModelReply {
  content: ContentBlock[];
  /** The text blocks joined in order. */
  text: string;
  /** Why the model stopped: "end_turn", "tool_use", "max_tokens", ... */
  stopReason: string;
  usage: { input_tokens: number; output_tokens: number };
}

export class ModelError extends Error {
  /** The HTTP status, when the endpoint answered. */
  readonly status: number | undefined;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ModelError";
    this.status = status;
  }
}

/** Sends one request to the model and returns its reply. Throws ModelError on any failure. */
export async function callModel(request: ModelRequest, options: ModelOptions): Promise<ModelReply> {
  const baseUrl = options.baseUrl.replace(/\/+$/, "");
  const body: Record<string, unknown> = {
    model: options.model ?? DEFAULT_MODEL,
    max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
    messages: request.messages,
  };
  if (request.system !== undefined) body.system = request.system;
  if (request.tools !== undefined) body.tools = request.tools;

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/v1/messages`, {
      method: "POST",
      headers: {
        "x-api-key": options.apiKey,
        "anthropic-version": API_VERSION,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(options.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
  } catch {
    throw new ModelError("Couldn't reach the model endpoint, or it didn't answer in time.");
  }
  const json = (await response.json().catch(() => undefined)) as
    | {
        content?: ContentBlock[];
        stop_reason?: string;
        usage?: ModelReply["usage"];
        error?: { message?: string };
      }
    | undefined;
  if (!response.ok)
    throw new ModelError(
      json?.error?.message ?? `The endpoint answered ${response.status}.`,
      response.status,
    );
  if (!json || !Array.isArray(json.content))
    throw new ModelError("The reply had no content.", response.status);
  return {
    content: json.content,
    text: json.content
      .filter((b): b is TextBlock => b.type === "text")
      .map((b) => b.text)
      .join(""),
    stopReason: json.stop_reason ?? "end_turn",
    usage: json.usage ?? { input_tokens: 0, output_tokens: 0 },
  };
}
