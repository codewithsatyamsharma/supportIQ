import jwt from "jsonwebtoken";
import type { CookieOptions, Response } from "express";

import { env } from "../config/env.js";
import type { UserRole } from "../models/User.js";

export interface AuthTokenPayload {
  userId: string;
  role: UserRole;
}

const COOKIE_NAME = "supportiq_token";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const generateToken = (
  payload: AuthTokenPayload
): string => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const verifyToken = (token: string): AuthTokenPayload => {
  const decoded = jwt.verify(token, env.JWT_SECRET);

  if (
    typeof decoded === "string" ||
    typeof decoded.userId !== "string" ||
    (decoded.role !== "customer" && decoded.role !== "support_admin")
  ) {
    throw new Error("Invalid authentication token");
  }

  return {
    userId: decoded.userId,
    role: decoded.role,
  };
};

export const setAuthCookie = (
  res: Response,
  token: string
): void => {
  res.cookie(COOKIE_NAME, token, cookieOptions);
};

export const clearAuthCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: cookieOptions.httpOnly,
    secure: cookieOptions.secure,
    sameSite: cookieOptions.sameSite,
    path: cookieOptions.path,
  });
};

export { COOKIE_NAME };