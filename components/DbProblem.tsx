import { explainDbError } from "@/lib/db-errors";

/** Server component: logs the full error for Vercel logs, shows the reader a fix-it hint. */
export function DbProblem({ error }: { error: unknown }) {
  console.error("[studysprint] database read failed:", error);
  const message = error instanceof Error ? error.message : String(error);
  return (
    <div role="alert" className="flex flex-col gap-1 rounded-md border border-error/40 bg-card p-4">
      <p className="font-medium text-error">Couldn&apos;t load from the database.</p>
      <p className="text-sm">{explainDbError(message)}</p>
    </div>
  );
}
