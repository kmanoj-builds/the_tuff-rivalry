import { describe, it, expect } from "vitest";
import { ApiError } from "../../src/utils/ApiError.js";
import { ApiResponse } from "../../src/utils/ApiResponse.js";

describe("Core utils", () => {
  it("creates an operational ApiError", () => {
    const err = new ApiError(404, "Player not found", "PLAYER_NOT_FOUND");
    expect(err.statusCode).toBe(404);
    expect(err.errorCode).toBe("PLAYER_NOT_FOUND");
    expect(err.isOperational).toBe(true);
  });

  it("creates a standard ApiResponse", () => {
    const res = new ApiResponse("Ok", { id: 1 });
    expect(res).toEqual({
      success: true,
      message: "Ok",
      data: { id: 1 },
    });
  });
});
