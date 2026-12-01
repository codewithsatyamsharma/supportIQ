import dotenv from "dotenv";

dotenv.config();
dotenv.config({ path: "src/.env", override: false });
import { z } from "zod";


const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(5001),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  MONGO_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  GEMINI_API_KEY: z.string().optional(),
  OPENROUTER_API_KEY: z.string().optional(),
  OPENROUTER_MODEL: z.string().default("openrouter/free"),
  SUPPORTIQ_DEMO_MODE: z.enum(["true", "false"]).default("false"),
  CLIENT_URL: z.string().url(),
  TRUST_PROXY_HOPS: z.coerce.number().int().nonnegative().default(0),
}).superRefine((config, ctx) => {
  if (config.NODE_ENV !== "production") return;

  for (const key of ["GEMINI_API_KEY", "OPENROUTER_API_KEY"] as const) {
    if (!config[key] || /^(your-|replace-with|changeme)/i.test(config[key])) {
      ctx.addIssue({ code: "custom", path: [key], message: "Set a valid provider key in production" });
    }
  }
  if (
    (config.OPENROUTER_MODEL === "openrouter/free" || config.OPENROUTER_MODEL.endsWith(":free") || config.OPENROUTER_MODEL === "provider/model-name") &&
    config.SUPPORTIQ_DEMO_MODE !== "true"
  ) {
    ctx.addIssue({ code: "custom", path: ["OPENROUTER_MODEL"], message: "Choose a paid model for production or explicitly enable SUPPORTIQ_DEMO_MODE" });
  }
  const clientUrl = new URL(config.CLIENT_URL);
  if (/localhost|127\.0\.0\.1/.test(clientUrl.hostname) || clientUrl.origin !== config.CLIENT_URL) {
    ctx.addIssue({ code: "custom", path: ["CLIENT_URL"], message: "Use the deployed frontend URL in production" });
  }
  if (/localhost|127\.0\.0\.1/.test(config.MONGO_URI) || config.MONGO_URI.includes("replace-with")) {
    ctx.addIssue({ code: "custom", path: ["MONGO_URI"], message: "Use the deployed MongoDB connection string in production" });
  }
  if (/replace-with|changeme/i.test(config.JWT_SECRET)) {
    ctx.addIssue({ code: "custom", path: ["JWT_SECRET"], message: "Set a generated JWT secret in production" });
  }
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:");
  console.error(result.error.flatten().fieldErrors);

  process.exit(1);
}

export const env = result.data;
