import { env } from "../../config/env.js";

const API_BASE = "https://generativelanguage.googleapis.com/v1beta";
export const GEMINI_CHAT_MODEL = "gemini-3.8-flash";

export class GeminiApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "GeminiApiError";
    this.statusCode = statusCode;
  }
}

export const requireGeminiApiKey = (): string => {
  if (!env.GEMINI_API_KEY) {
    throw new GeminiApiError("Gemini API is not configured.", 503);
  }
  return env.GEMINI_API_KEY;
};

export const geminiRequest = async <T>(
  endpoint: string,
  payload: unknown
): Promise<T> => {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": requireGeminiApiKey(),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) {
      throw new GeminiApiError("Gemini request timed out.", 504);
    }
    throw new GeminiApiError("Gemini is unreachable right now. Check the server network and try again.", 503);
  }

  const result = await response.json().catch(() => null) as (T & { error?: { message?: string; status?: string } }) | null;
  if (!response.ok) {
    const providerMessage = result?.error?.message;
    if (response.status === 429) {
      throw new GeminiApiError("Gemini is rate limited right now. Please try again shortly.", 429);
    }
    if (response.status >= 500) {
      throw new GeminiApiError("Gemini is temporarily unavailable. Please try again shortly.", 503);
    }
    throw new GeminiApiError(`Gemini rejected the request${providerMessage ? `: ${providerMessage}` : "."}`, 502);
  }
  if (!result) throw new GeminiApiError("Gemini returned a malformed response.", 502);
  return result as T;
};
