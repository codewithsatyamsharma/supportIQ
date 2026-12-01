import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ZodError } from "zod";

export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const error = Object.assign(
    new Error(`Route not found: ${req.method} ${req.originalUrl}`),
    { statusCode: 404 },
  );

  next(error);
};

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || "Internal server error";

  // Zod validation errors
  if (error instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";

    return res.status(statusCode).json({
      success: false,
      message,
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  // MongoDB duplicate key
  if (error.code === 11000) {
    statusCode = 409;
    message = "A record with this information already exists";
  }

  // Mongoose validation errors
  else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = "Database validation failed";
  }

  // Invalid MongoDB ObjectId
  else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // JWT errors
  else if (
    error?.name === "TokenExpiredError" ||
    error?.name === "JsonWebTokenError"
  ) {
    statusCode = 401;
    message = "Authentication failed";
  }

  // Timeout errors
  else if (
    error.name === "AbortError" ||
    error.name === "TimeoutError" ||
    error.code === "ETIMEDOUT"
  ) {
    statusCode = 504;
    message = "The service took too long to respond";
  }

  // Preserve provider rate limits so clients can retry after the quota window.
  else if (error.status === 429 || error.statusCode === 429) {
    statusCode = 429;
    message = "AI service is rate limited right now. Please try again later.";
  }

  else if (error.statusCode === 503) {
    statusCode = 503;
  }

  // Provider network failures are temporary service outages, not successful chat replies.
  else if (/fetch failed|unable to make request/i.test(String(error.message))) {
    statusCode = 503;
    message = "AI service is unavailable right now. Please try again shortly.";
  }

  // Hide internal details in production
  if (process.env.NODE_ENV === "production" && statusCode >= 500) {
    message = "Internal server error";
  }

  console.error({
    method: req.method,
    path: req.originalUrl,
    statusCode,
    error: error.message,
  });

  return res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" && {
      stack: error.stack,
    }),
  });
};
