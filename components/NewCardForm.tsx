"use client";

import { useActionState } from "react";
import { addCardAction, type FormState } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function NewCardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    addCardAction.bind(null, deckId),
    { errors: [] },
  );
  return (
    <form action={action} className="flex flex-col gap-3" noValidate>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Front (question)
        <textarea name="front" rows={2} defaultValue={state.values?.front} className="rounded border px-3 py-2" />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Back (answer)
        <textarea name="back" rows={2} defaultValue={state.values?.back} className="rounded border px-3 py-2" />
      </label>
      <FormErrors errors={state.errors} />
      <button type="submit" disabled={pending} className="self-start rounded border px-4 py-2">
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}
