"use server";

import { refresh, revalidatePath } from "next/cache";
import { nextBox } from "@/lib/leitner";
import * as db from "@/lib/db";
import { isUuid, validateCard, validateDeckName } from "@/lib/validation";

// `values` lets a form keep what the user typed when validation fails.
export type FormState = { errors: string[]; values?: Record<string, string> };

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "");

export async function createDeckAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const result = validateDeckName(formData.get("name"));
  if (!result.ok) return { errors: result.errors, values: { name: text(formData, "name") } };
  await db.createDeck(result.value);
  refresh();
  return { errors: [] };
}

export async function addCardAction(deckId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const values = { front: text(formData, "front"), back: text(formData, "back") };
  const result = validateCard(values);
  if (!result.ok) return { errors: result.errors, values };
  const deck = isUuid(deckId) ? await db.getDeck(deckId) : null;
  if (!deck) return { errors: ["This deck no longer exists"], values };
  await db.addCard(deckId, result.value.front, result.value.back);
  refresh();
  return { errors: [] };
}

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

export async function recordAnswerAction(cardId: string, correct: boolean): Promise<AnswerResult> {
  if (!isUuid(cardId) || typeof correct !== "boolean") return { ok: false, error: "Invalid answer" };
  const card = await db.getCard(cardId);
  if (!card) return { ok: false, error: "This card no longer exists" };
  const box = nextBox(card.box, correct);
  await db.setCardBox(card.id, box);
  revalidatePath(`/decks/${card.deck_id}`);
  return { ok: true, box };
}
