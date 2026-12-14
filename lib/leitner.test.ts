import { describe, expect, it } from "vitest";
import { nextBox, studyOrder } from "./leitner";

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, true)).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a card in box 4 answered wrong to box 1", () => {
    expect(nextBox(4, false)).toBe(1);
  });

  it("keeps a card in box 1 answered wrong in box 1", () => {
    expect(nextBox(1, false)).toBe(1);
  });

  it("walks a card from box 1 up to box 5 and no further", () => {
    let box = 1;
    const seen: number[] = [];
    for (let i = 0; i < 6; i++) {
      box = nextBox(box, true);
      seen.push(box);
    }
    expect(seen).toEqual([2, 3, 4, 5, 5, 5]);
  });
});

describe("studyOrder", () => {
  const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

  it("puts the box-1 card first given cards in boxes 3, 1, 2", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["c1", "c2", "c3"]);
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("newer", 1, "2026-03-01T10:00:00Z"),
      card("older", 1, "2026-03-01T09:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });

  it("does not change the array it was given", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 1, "2026-01-01T00:00:00Z")];
    studyOrder(cards);
    expect(cards.map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("returns an empty list for an empty deck", () => {
    expect(studyOrder([])).toEqual([]);
  });
});
