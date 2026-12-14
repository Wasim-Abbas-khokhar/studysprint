# StudySprint

A small flashcard app. Create a deck, add cards (question on the front, answer on the back) and study them with Leitner boxes: a right answer moves a card up a box (max 5), a wrong answer sends it back to box 1, and lower boxes come first.

**Live:** https://studysprint-eight.vercel.app

- PRD: [`docs/PRD.md`](docs/PRD.md)
- Tickets: [`docs/tickets/`](docs/tickets/)
- Grill-me decisions: [`docs/grill-me.md`](docs/grill-me.md)

## Stack

Next.js 16 (App Router, TypeScript), Tailwind CSS 4, Supabase Postgres, Vitest. Deployed on Vercel. No login, no AI, no paid services.

## Run it locally

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. Copy `env.example` to `.env.local` and fill in your Project URL and secret key. `.env.local` is git-ignored; never commit it.
3. Install and run:

```bash
npm install
npm test        # Vitest: Leitner rules and validation
npm run dev     # http://localhost:3000
```

## How it's built

- `lib/leitner.ts` and `lib/validation.ts` are pure functions; all tests go through these two seams.
- `lib/db.ts` is the only file that talks to Supabase. It is marked `server-only`, so the secret key can never be bundled into the browser.
- `app/actions.ts` holds the server actions (create deck, add card, record answer). Every one validates its input on the server.
- Row level security is on for both tables with no policies, so only the server (secret key) can read or write.

## Deploy

Import the repo in Vercel, add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as environment variables, and deploy. Every push to `main` redeploys.
