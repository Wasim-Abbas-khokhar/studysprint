// Turns a raw database error into a plain hint about what to fix.
// Production hides server error text from the browser, so the hint is chosen on the server.
// It names settings to check and never includes the error text or any secret.

export function explainDbError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("must be set")) {
    return "The server is missing SUPABASE_URL or SUPABASE_SECRET_KEY. Add both in Vercel → Settings → Environment Variables, then redeploy.";
  }
  if (m.includes("invalid api key") || m.includes("jwt") || m.includes("unauthorized")) {
    return "Supabase rejected the secret key. Copy the secret key again from Supabase → Project Settings → API Keys into SUPABASE_SECRET_KEY in Vercel, then redeploy.";
  }
  if (m.includes("could not find the table") || m.includes("does not exist") || m.includes("pgrst205")) {
    return "The decks and cards tables don't exist yet. Run supabase/schema.sql in the Supabase SQL Editor.";
  }
  if (m.includes("permission denied")) {
    return "The server's key isn't allowed to use the tables. In the Supabase SQL Editor run: grant usage on schema public to service_role; grant select, insert, update, delete on table public.decks, public.cards to service_role;";
  }
  if (m.includes("fetch failed") || m.includes("enotfound") || m.includes("econnrefused")) {
    return "The server can't reach Supabase. Check that SUPABASE_URL is your Project URL (https://<ref>.supabase.co) and that the project isn't paused.";
  }
  return "The database returned an error. Check the function logs in Vercel → Deployments → latest → Logs.";
}
