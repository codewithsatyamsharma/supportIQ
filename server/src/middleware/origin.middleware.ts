import type { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];

export const verifyOrigin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (SAFE_METHODS.includes(req.method)) {
    return next();
  }

  const origin = req.headers.origin;

  // Allow non-browser clients without an Origin header.
  if (!origin) {
    return next();
  }

  if (origin !== env.CLIENT_URL) {
    return next(new AppError("Request origin not allowed", 403));
  }

  next();
};