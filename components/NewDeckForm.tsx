"use client";

import { useActionState } from "react";
import { createDeckAction, type FormState } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { Button, inputStyles } from "./ui";

export function NewDeckForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createDeckAction, { errors: [] });
  const invalid = state.errors.length > 0;
  return (
    <form action={action} className="flex flex-col gap-2" noValidate>
      <label htmlFor="deck-name" className="text-sm font-medium">Name a new deck</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="deck-name" name="name" maxLength={80} defaultValue={state.values?.name}
          placeholder="Cell biology, Spanish verbs…" aria-invalid={invalid} aria-describedby="deck-errors"
          className={`${inputStyles} min-w-0 flex-1`} />
        <Button type="submit" disabled={pending}>{pending ? "Creating…" : "Create deck"}</Button>
      </div>
      <FormErrors errors={state.errors} id="deck-errors" />
    </form>
  );
}
