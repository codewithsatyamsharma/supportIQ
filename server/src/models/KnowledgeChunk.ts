
import mongoose, { Schema, type Document } from "mongoose";

export interface IKnowledgeChunk extends Document {
  documentId: string;
  title: string;
  category: string;
  content: string;
  chunkIndex: number;
  embedding: number[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const knowledgeChunkSchema = new Schema<IKnowledgeChunk>(
  {
    documentId: {
      type: String,
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
    },
    content: {
      type: String,
      required: true,
    },
    chunkIndex: {
      type: Number,
      required: true,
    },
    embedding: {
      type: [Number],
      required: true,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

knowledgeChunkSchema.index({
  documentId: 1,
  chunkIndex: 1,
});

const KnowledgeChunk = mongoose.model<IKnowledgeChunk>(
  "KnowledgeChunk",
  knowledgeChunkSchema
);

export default KnowledgeChunk;
