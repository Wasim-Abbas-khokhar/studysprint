export type Result<T> = { ok: true; value: T } | { ok: false; errors: string[] };

export const DECK_NAME_MAX = 80;

export function validateDeckName(raw: unknown): Result<string> {
  const name = typeof raw === "string" ? raw.trim() : "";
  if (name.length === 0) return { ok: false, errors: ["Deck name is required"] };
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, errors: [`Deck name must be ${DECK_NAME_MAX} characters or fewer`] };
  }
  return { ok: true, value: name };
}

export const CARD_SIDE_MAX = 200;

function checkSide(label: "Front" | "Back", raw: unknown, errors: string[]): string {
  const text = typeof raw === "string" ? raw.trim() : "";
  if (text.length === 0) errors.push(`${label} is required`);
  else if (text.length > CARD_SIDE_MAX) errors.push(`${label} must be ${CARD_SIDE_MAX} characters or fewer`);
  return text;
}

export function validateCard(input: { front: unknown; back: unknown }): Result<{ front: string; back: string }> {
  const errors: string[] = [];
  const front = checkSide("Front", input.front, errors);
  const back = checkSide("Back", input.back, errors);
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: { front, back } };
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
