
import KnowledgeChunk from "../../models/KnowledgeChunk.js";
import { generateEmbeddings } from "./embedding.service.js";

export type RetrievedChunk = {
  title: string;
  category: string;
  content: string;
  score: number;
};

const VECTOR_INDEX = "knowledge_vector_index";
const MAX_RESULTS = 4;

// This is a starting threshold, not a universal relevance score.
// Tune it against real policy questions and expected answers.
const MIN_RELEVANCE_SCORE = 0.55;

const lexicalFallback = async (question: string): Promise<RetrievedChunk[]> => {
  const chunks = await KnowledgeChunk.find({ isActive: true })
    .select("title category content")
    .limit(500)
    .lean();
  const terms = question.toLowerCase().match(/[a-z0-9]{3,}/g) ?? [];
  if (!terms.length) return [];
  return chunks
    .map((chunk) => {
      const text = `${chunk.title} ${chunk.category} ${chunk.content}`.toLowerCase();
      const score = terms.reduce((total, term) => total + (text.includes(term) ? 1 : 0), 0) / terms.length;
      return { title: chunk.title, category: chunk.category, content: chunk.content, score };
    })
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS);
};

const cosineFallback = async (queryVector: number[]): Promise<RetrievedChunk[]> => {
  const chunks = await KnowledgeChunk.find({ isActive: true })
    .select("+embedding title category content")
    .limit(1000)
    .lean();
  const scored: RetrievedChunk[] = [];
  for (const chunk of chunks) {
    const vector = chunk.embedding ?? [];
    if (vector.length !== queryVector.length) continue;
    const score = vector.reduce((sum, value, index) => sum + value * queryVector[index], 0);
    if (score > 0.2) scored.push({ title: chunk.title, category: chunk.category, content: chunk.content, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS);
};

export const retrieveRelevantKnowledge = async (
  question: string
): Promise<RetrievedChunk[]> => {
  let queryVector: number[];
  try {
    [queryVector] = await generateEmbeddings([question], "RETRIEVAL_QUERY");
  } catch (error) {
    console.warn("Semantic embedding unavailable; using lexical retrieval:", error instanceof Error ? error.message : error);
    return lexicalFallback(question);
  }

  try {
    const results = await KnowledgeChunk.aggregate([
      {
        $vectorSearch: {
          index: VECTOR_INDEX,
          path: "embedding",
          queryVector,
          numCandidates: 100,
          limit: MAX_RESULTS,
          filter: { isActive: true },
        },
      },
      {
        $project: {
          _id: 0, title: 1, category: 1, content: 1,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ]);
    const relevant = results
      .filter((item) => typeof item.score === "number" && item.score >= MIN_RELEVANCE_SCORE)
      .map((item) => ({ title: item.title, category: item.category, content: item.content, score: item.score }));
    return relevant.length ? relevant : cosineFallback(queryVector);
  } catch (error) {
    // Local MongoDB does not support Atlas vectorSearch; use stored Gemini vectors directly.
    console.warn("Vector search unavailable; using local cosine retrieval:", error instanceof Error ? error.message : error);
    return cosineFallback(queryVector);
  }
};
