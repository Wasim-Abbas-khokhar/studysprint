export function FormErrors({ errors, id }: { errors: string[]; id?: string }) {
  return (
    <div aria-live="polite" id={id}>
      {errors.length > 0 && (
        <ul className="flex flex-col gap-0.5 text-sm font-medium text-error">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
    </div>
  );
}
