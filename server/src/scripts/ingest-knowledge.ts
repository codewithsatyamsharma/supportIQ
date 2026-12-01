
import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import { ingestKnowledgeBase } from "../services/rag/ingestion.service.js";

const run = async () => {
  try {
    await connectDB();
    await ingestKnowledgeBase();
  } catch (error) {
    console.error("Knowledge ingestion failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

await run();
