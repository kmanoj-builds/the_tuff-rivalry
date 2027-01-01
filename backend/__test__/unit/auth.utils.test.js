import { describe, it, expect } from "vitest";
import {
  generateInviteCode,
  hashToken,
  parseDurationToMs,
  sanitizeUser,
} from "../../src/modules/auth/auth.utils.js";

describe("auth.utils", () => {
  it("parses duration strings to milliseconds", () => {
    expect(parseDurationToMs("15m", 0)).toBe(15 * 60 * 1000);
    expect(parseDurationToMs("7d", 0)).toBe(7 * 24 * 60 * 60 * 1000);
    expect(parseDurationToMs("invalid", 1234)).toBe(1234);
  });

  it("hashes tokens deterministically with SHA-256", () => {
    const a = hashToken("sample-token");
    const b = hashToken("sample-token");
    const c = hashToken("other-token");
    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(a).toHaveLength(64);
  });

  it("generates uppercase invite codes with prefix", () => {
    const code = generateInviteCode("TR");
    expect(code).toMatch(/^TR-[0-9A-F]{4}-[0-9A-F]{4}$/);
  });

  it("strips password when sanitizing user", () => {
    const result = sanitizeUser({
      _id: { toString: () => "507f1f77bcf86cd799439011" },
      firstName: "Manoj",
      lastName: "K",
      emailId: "manoj@example.com",
      password: "secret-hash",
      role: "MEMBER",
      playerId: null,
      status: "ACTIVE",
      createdAt: new Date("2027-01-01T00:00:00Z"),
    });
    expect(result).not.toHaveProperty("password");
    expect(result.userId).toBe("507f1f77bcf86cd799439011");
  });
});
