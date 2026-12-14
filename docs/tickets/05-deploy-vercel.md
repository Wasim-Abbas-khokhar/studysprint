# 05: Deploy to Vercel with Supabase

**What to build:** The app is live on a Vercel URL, reading and writing the Supabase database. Every push to `main` redeploys automatically.

**Blocked by:** 01 (deploy early; later tickets redeploy on push)

**Status:** ready-for-agent

- [ ] GitHub repo is public and contains no `.env` file or key
- [ ] Vercel project imported from GitHub with `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set as environment variables
- [ ] On the live URL: create a deck, add a card, study it, and the box change persists after reload
