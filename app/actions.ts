"use server";

import { refresh } from "next/cache";
import * as db from "@/lib/db";
import { validateDeckName } from "@/lib/validation";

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
