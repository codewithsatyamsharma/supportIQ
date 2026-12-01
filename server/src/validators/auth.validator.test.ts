import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./auth.validator.js";

describe("authentication input validation", () => {
  it("normalizes registration names and email addresses", () => {
    expect(registerSchema.parse({
      name: "  Ada Lovelace ",
      email: "  ADA@Example.com ",
      password: "correct-horse-battery",
    })).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      password: "correct-horse-battery",
    });
  });

  it("rejects weak passwords and malformed emails", () => {
    expect(registerSchema.safeParse({ name: "Ada", email: "not-an-email", password: "short" }).success).toBe(false);
  });

  it("normalizes login email without changing the password", () => {
    expect(loginSchema.parse({ email: " ADA@Example.com ", password: "  exact password  " })).toEqual({
      email: "ada@example.com",
      password: "  exact password  ",
    });
  });
});
