"use client";

import { useActionState } from "react";
import { addCardAction, type FormState } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { Button, inputStyles } from "./ui";

export function NewCardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(addCardAction.bind(null, deckId), { errors: [] });
  const invalid = state.errors.length > 0;
  return (
    <form action={action} className="flex flex-col gap-4" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Question
        <textarea name="front" rows={2} maxLength={200} defaultValue={state.values?.front}
          aria-invalid={invalid} aria-describedby="card-errors" className={`${inputStyles} font-serif`} />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Answer
        <textarea name="back" rows={2} maxLength={200} defaultValue={state.values?.back}
          aria-invalid={invalid} aria-describedby="card-errors" className={`${inputStyles} font-serif`} />
      </label>
      <FormErrors errors={state.errors} id="card-errors" />
      <Button type="submit" disabled={pending} className="self-start">{pending ? "Saving…" : "Save card"}</Button>
    </form>
  );
}
