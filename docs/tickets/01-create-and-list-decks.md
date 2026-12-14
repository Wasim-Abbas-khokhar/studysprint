# 01: App skeleton + create a deck + list decks

**What to build:** A student opens the app, types a deck name, saves it, and sees it in the list of decks (newest first). Decks are stored in Supabase and survive a reload. A blank or over-long name shows the PRD's error message. Includes the Next.js + Tailwind + Vitest skeleton, the SQL for both tables with RLS on, and the server-only Supabase data module.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] Creating a deck "Biology" shows it in the list, and it is still there after reload
- [ ] A blank name shows "Deck name is required"; 81 characters shows "Deck name must be 80 characters or fewer"
- [ ] Deck-name validation has unit tests (blank, 80 accepted, 81 rejected)
- [ ] The secret key is only read in server code; `.env.local` is not tracked by git
- [ ] `supabase/schema.sql` creates `decks` and `cards` with RLS enabled
