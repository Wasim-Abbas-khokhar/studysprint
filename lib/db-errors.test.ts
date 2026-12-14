import { describe, expect, it } from "vitest";
import { explainDbError } from "./db-errors";

describe("explainDbError", () => {
  it("points to Vercel env vars when they are missing", () => {
    const hint = explainDbError("SUPABASE_URL and SUPABASE_SECRET_KEY must be set (see env.example)");
    expect(hint).toContain("Environment Variables");
  });

  it("points to the secret key when Supabase rejects it", () => {
    expect(explainDbError("Database error: Invalid API key")).toContain("secret key");
  });

  it("points to schema.sql when the tables don't exist", () => {
    const hint = explainDbError("Database error: Could not find the table 'public.decks' in the schema cache");
    expect(hint).toContain("schema.sql");
  });

  it("points to the project URL when Supabase can't be reached", () => {
    expect(explainDbError("Database error: TypeError: fetch failed")).toContain("SUPABASE_URL");
  });

  it("points to the grants when Postgres denies the server role", () => {
    const hint = explainDbError("Database error: permission denied for table decks");
    expect(hint).toContain("grant");
  });

  it("falls back to the Vercel logs for anything else", () => {
    expect(explainDbError("something unexpected")).toContain("logs");
  });
});
