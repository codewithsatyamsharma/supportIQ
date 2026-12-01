import express from "express";
import fs from "node:fs";
import path from "node:path";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import conversationRoutes from "./routes/conversation.routes.js";
import ticketRoutes from "./routes/ticket.routes.js";
import orderRoutes from "./routes/order.routes.js";
import { verifyOrigin } from "./middleware/origin.middleware.js";
import { env } from "./config/env.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();
if (env.TRUST_PROXY_HOPS > 0) app.set("trust proxy", env.TRUST_PROXY_HOPS);
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());
app.use(verifyOrigin);
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: "draft-8", legacyHeaders: false }));
app.get("/api/health", (_req, res) => res.status(200).json({ success: true, message: "SupportIQ API is running", timestamp: new Date().toISOString() }));
app.use("/api/auth", authRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/orders", orderRoutes);

// In a single-service deployment (e.g. Render), serve the built SPA on the
// same origin as the API so cookie authentication does not depend on CORS.
const clientBuildPath = path.resolve(process.cwd(), "../client/dist");
if (env.NODE_ENV === "production" && fs.existsSync(path.join(clientBuildPath, "index.html"))) {
  app.use(express.static(clientBuildPath, { index: false }));
  app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
    res.sendFile(path.join(clientBuildPath, "index.html"));
  });
}

app.use(notFound);
app.use(errorHandler);
export default app;
