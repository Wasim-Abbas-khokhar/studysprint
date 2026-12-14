export function FormErrors({ errors }: { errors: string[] }) {
  return (
    <div aria-live="polite">
      {errors.length > 0 && (
        <ul className="text-sm text-red-700">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}
    </div>
  );
}
