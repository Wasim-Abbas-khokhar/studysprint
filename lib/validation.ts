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
