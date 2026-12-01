import { env } from "../../config/env.js";

const OPENROUTER_CHAT_URL = "https://openrouter.ai/api/v1/chat/completions";
export const OPENROUTER_MODEL = env.OPENROUTER_MODEL;

export class OpenRouterApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "OpenRouterApiError";
    this.statusCode = statusCode;
  }
}

const requireApiKey = (): string => {
  if (!env.OPENROUTER_API_KEY) {
    throw new OpenRouterApiError("OpenRouter API is not configured.", 503);
  }
  return env.OPENROUTER_API_KEY;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const openRouterRequest = async <T>(payload: unknown): Promise<T> => {
  let response: Response | undefined;
  const apiKey = requireApiKey();

  // Retry transient 503 responses twice with short exponential backoff.
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(OPENROUTER_CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "https://supportiq.local",
          "X-Title": "SupportIQ",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(45_000),
      });
    } catch (error) {
      if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) {
        throw new OpenRouterApiError("OpenRouter request timed out.", 504);
      }
      throw new OpenRouterApiError("OpenRouter is unreachable. Check the server network and try again.", 503);
    }

    if (response.status !== 503 || attempt === 2) break;
    await sleep(1_000 * 2 ** attempt);
  }

  if (!response) {
    throw new OpenRouterApiError("OpenRouter did not return a response.", 503);
  }

  const result = await response.json().catch(() => null) as
    | (T & { error?: { message?: string; code?: number | string } })
    | null;

  if (!response.ok) {
    const providerMessage = result?.error?.message;
    if (response.status === 429) {
      throw new OpenRouterApiError("OpenRouter free-model rate limit reached. Please try again later.", 429);
    }
    if (response.status >= 500) {
      throw new OpenRouterApiError("OpenRouter is temporarily unavailable. Please try again shortly.", 503);
    }
    throw new OpenRouterApiError(
      `OpenRouter rejected the request${providerMessage ? `: ${providerMessage}` : "."}`,
      502
    );
  }

  if (!result) {
    throw new OpenRouterApiError("OpenRouter returned a malformed response.", 502);
  }
  return result as T;
};
