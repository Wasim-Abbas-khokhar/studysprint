import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects a blank name with 'Deck name is required'", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      errors: ["Deck name is required"],
    });
  });

  it("accepts an 80-character name and trims it", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });

  it("rejects an 81-character name", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      errors: ["Deck name must be 80 characters or fewer"],
    });
  });
});
