import { describe, expect, it } from "vitest";
import { isUuid, validateCard, validateDeckName } from "./validation";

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

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "Paris" })).toEqual({
      ok: false,
      errors: ["Front is required"],
    });
  });

  it("rejects a whitespace-only back with 'Back is required'", () => {
    expect(validateCard({ front: "Capital of France?", back: "   " })).toEqual({
      ok: false,
      errors: ["Back is required"],
    });
  });

  it("returns both errors when both sides are missing", () => {
    expect(validateCard({ front: null, back: undefined })).toEqual({
      ok: false,
      errors: ["Front is required", "Back is required"],
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "Q", back: "b".repeat(201) })).toEqual({
      ok: false,
      errors: ["Back must be 200 characters or fewer"],
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard({ front: "f".repeat(201), back: "A" })).toEqual({
      ok: false,
      errors: ["Front must be 200 characters or fewer"],
    });
  });

  it("accepts 200-character sides and returns them trimmed", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard({ front: ` ${front} `, back: `${back}\n` })).toEqual({
      ok: true,
      value: { front, back },
    });
  });
});

describe("isUuid", () => {
  it("accepts a Postgres uuid and rejects anything else", () => {
    expect(isUuid("3f2b8c1e-9a4d-4c2b-8e7f-1a2b3c4d5e6f")).toBe(true);
    expect(isUuid("not-a-uuid")).toBe(false);
    expect(isUuid(42)).toBe(false);
  });
});
