# Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
It recommended re-showing a missed card at the end of the same session. I said no: the Leitner rule already sends a missed card to box 1, so it comes up first next session. Re-queueing would make sessions possibly endless and add a second ordering rule to build and test.

**2. What did you cut from scope, and why?**
Login, editing and deleting decks or cards, import/export, statistics and per-box counts. Each one is a feature on its own, and for a 2-hour build a small app that is tested, committed and live is worth more than a bigger one that isn't.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
On the live site the page loaded and then disappeared into "This page couldn't load". I reproduced it with a Playwright script against the production build: any database failure crashed the whole page because nothing caught it. I wrote tests for a function that turns database errors into fix-it hints, then caught failures on each page so a red message replaces the deck list instead. The hint then pointed to the real cause, missing table grants in Supabase.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md is this project's standing rules, loaded every session: the stack, the commands, "secrets only from process.env", "max 200 characters". A skill like tdd is a reusable recipe for one kind of job (red, then green, test at agreed seams). It works in any project and is pulled in only when the job fits.

**5. Why must .env.local never be committed, and where do the keys live in production?**
It holds the Supabase secret key, which bypasses row level security. Anyone who sees it in a public repo can read, change or delete all the data, and bots scan GitHub for keys within minutes. In production the keys live in Vercel's Environment Variables, read on the server through process.env.
