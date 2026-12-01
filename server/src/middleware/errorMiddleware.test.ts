import { describe, expect, it, vi } from "vitest";
import type { Request, Response } from "express";
import { notFound } from "./errorMiddleware.js";

describe("not found middleware", () => {
  it("forwards a 404 status for unknown routes", () => {
    const next = vi.fn();
    notFound(
      { method: "GET", originalUrl: "/api/missing" } as Request,
      {} as Response,
      next,
    );

    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 404 }));
  });
});
