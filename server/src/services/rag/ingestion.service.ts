
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import KnowledgeChunk from "../../models/KnowledgeChunk.js";
import { chunkText } from "./chunk.service.js";
import { generateEmbeddings } from "./embedding.service.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

const documentsDirectory = path.resolve(
  currentDirectory,
  "../../knowledge-base/documents"
);

const documents = [
  { file: "refund.md", title: "Refund Policy", category: "refund" },
  { file: "shipping.md", title: "Shipping Policy", category: "shipping" },
  { file: "cancellation.md", title: "Cancellation Policy", category: "cancellation" },
  { file: "payment.md", title: "Payment Policy", category: "payment" },
];

export const ingestKnowledgeBase = async () => {
  let totalChunks = 0;

  for (const document of documents) {
    const filePath = path.join(documentsDirectory, document.file);
    const content = await fs.readFile(filePath, "utf-8");

    const chunks = chunkText(content);

    // Generate vectors in batches to avoid oversized API requests.
    const batchSize = 20;
    const documentId = document.file.replace(".md", "");

    await KnowledgeChunk.deleteMany({ documentId });

    for (let i = 0; i < chunks.length; i += batchSize) {
      const batch = chunks.slice(i, i + batchSize);
      const embeddings = await generateEmbeddings(batch, "RETRIEVAL_DOCUMENT");

      await KnowledgeChunk.insertMany(
        batch.map((chunk, index) => ({
          documentId,
          title: document.title,
          category: document.category,
          content: chunk,
          chunkIndex: i + index,
          embedding: embeddings[index],
          isActive: true,
        }))
      );
    }

    totalChunks += chunks.length;

    console.log(
      `Ingested ${document.title}: ${chunks.length} chunks`
    );
  }

  console.log(`Knowledge base ingestion complete: ${totalChunks} chunks`);
};
