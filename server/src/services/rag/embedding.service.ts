import { geminiRequest, GeminiApiError } from "../ai/gemini.client.js";

const EMBEDDING_MODEL = "models/gemini-embedding-001";
export const EMBEDDING_DIMENSIONS = 1024;
export type EmbeddingTask = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";

type GeminiEmbeddingResponse = {
  embeddings?: Array<{ values?: number[] }>;
};

export const generateEmbeddings = async (
  texts: string[],
  taskType: EmbeddingTask = "RETRIEVAL_DOCUMENT"
): Promise<number[][]> => {
  if (texts.length === 0) return [];

  const response = await geminiRequest<GeminiEmbeddingResponse>(
    "models/gemini-embedding-001:batchEmbedContents",
    {
      requests: texts.map((text) => ({
        model: EMBEDDING_MODEL,
        content: { parts: [{ text }] },
        taskType,
        outputDimensionality: EMBEDDING_DIMENSIONS,
      })),
    }
  );

  if (!Array.isArray(response.embeddings) || response.embeddings.length !== texts.length) {
    throw new GeminiApiError("Gemini returned an incomplete embedding response.", 502);
  }

  return response.embeddings.map((item) => {
    const values = item.values;
    if (!Array.isArray(values) || values.length !== EMBEDDING_DIMENSIONS || values.some((value) => !Number.isFinite(value))) {
      throw new GeminiApiError("Gemini returned an invalid embedding vector.", 502);
    }

    // Gemini embedding-001 requires normalization when using fewer than 3072 dimensions.
    const norm = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0));
    if (!Number.isFinite(norm) || norm === 0) {
      throw new GeminiApiError("Gemini returned an empty embedding vector.", 502);
    }
    return values.map((value) => value / norm);
  });
};
