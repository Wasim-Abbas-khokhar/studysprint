"use client";

import { useActionState } from "react";
import { createDeckAction, type FormState } from "@/app/actions";
import { FormErrors } from "./FormErrors";

export function NewDeckForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createDeckAction, { errors: [] });
  return (
    <form action={action} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="text-sm font-medium">New deck</label>
      <div className="flex gap-2">
        <input id="deck-name" name="name" defaultValue={state.values?.name} placeholder="e.g. Biology"
          className="min-w-0 flex-1 rounded border px-3 py-2" />
        <button type="submit" disabled={pending} className="rounded border px-4 py-2">
          {pending ? "Saving…" : "Create deck"}
        </button>
      </div>
      <FormErrors errors={state.errors} />
    </form>
  );
}
