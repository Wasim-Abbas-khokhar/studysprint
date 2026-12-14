# PRD: StudySprint

Status: ready-for-agent

## Problem Statement

Students revising for exams re-read their notes over and over, spending the same time on
material they already know as on material they keep forgetting. They want a quick, free way
to turn notes into question-and-answer cards and drill the ones they get wrong more often
than the ones they know, without signing up for anything or paying for a service.

## Solution

StudySprint is a small web app. A student creates a deck, adds cards (a question on the front,
an answer on the back), and studies the deck. Study mode uses Leitner boxes: each card lives
in box 1–5; a correct answer moves it up a box, a wrong answer sends it back to box 1, and
low-box cards are shown first. There is no login: anyone with the URL uses the same decks.

## Users

A single student (or a class sharing one URL) on a laptop or phone.

## User Stories

1. As a student, I can create a deck with a name, so that I can group cards by subject.
2. As a student, I see an error "Deck name is required" if I save a deck with an empty or blank name.
3. As a student, I see an error "Deck name must be 80 characters or fewer" if the name is too long.
4. As a student, I can see a list of all decks, newest first, so that I can pick one to work on.
5. As a student, I can open a deck and see its cards with the box each card is in.
6. As a student, I can add a card with a front (question) and back (answer) to a deck.
7. As a student, I see "Front is required" if I save a card with an empty front.
8. As a student, I see "Back is required" if I save a card with an empty back.
9. As a student, I see "Front must be 200 characters or fewer" / "Back must be 200 characters or fewer" if a side is too long.
10. As a student, a new card starts in box 1.
11. As a student, I can start a study session for a deck that has at least one card.
12. As a student, I see a friendly message instead of a session if the deck has no cards.
13. As a student, in study mode I see one card's front at a time, in a big readable card.
14. As a student, I can flip the card to reveal the answer.
15. As a student, after flipping I can mark "Got it" or "Missed it".
16. As a student, "Got it" moves the card up one box (never above box 5).
17. As a student, "Missed it" sends the card back to box 1.
18. As a student, cards in lower boxes come first, so I practise what I know least.
19. As a student, I see my progress in the session ("Card 3 of 10").
20. As a student, when I have answered every card once I see a "Session complete" screen with how many I got right, and links to study again or go back to the deck.
21. As a student, my boxes are saved, so the next session reflects my previous answers.
22. As a student, the app works on my phone screen.
23. As the developer, I can't reach the database from the browser; only server code can.

## Acceptance Criteria (testable)

Validation (server-side, inputs trimmed first):
- Saving a card with an empty or whitespace-only front is rejected with "Front is required".
- Saving a card with an empty or whitespace-only back is rejected with "Back is required".
- A card with a 200-character back is accepted; a 201-character back is rejected with "Back must be 200 characters or fewer" (same rule for front).
- A card missing both sides returns both errors.
- A deck name that is blank is rejected with "Deck name is required"; 81 characters is rejected with "Deck name must be 80 characters or fewer"; 80 is accepted.

Leitner (see exact rules below):
- A card in box 2 answered correctly moves to box 3.
- A card in box 5 answered correctly stays in box 5.
- A card in box 4 answered wrong goes to box 1.
- A card in box 1 answered wrong stays in box 1.
- Given cards in boxes 3, 1, 2, the first card in the study order is the box-1 card, then box 2, then box 3.
- Two cards in the same box are ordered oldest first.

End to end (checked by hand on the live URL):
- Create a deck → it appears in the deck list after reload.
- Add a card → it appears in the deck with "Box 1".
- Study the deck, mark "Got it" → the deck page shows that card in box 2.

## Leitner Rules (exact)

- There are five boxes, numbered 1 to 5. Every new card starts in box 1.
- Correct answer ("Got it"): new box = min(current box + 1, 5).
- Wrong answer ("Missed it"): new box = 1, whatever the current box.
- Study order: all cards in the deck, sorted by box ascending (box 1 first); cards in the same box are sorted by creation time, oldest first.
- A session shows each card exactly once, in that order, fixed when the session starts. A missed card is not re-shown in the same session; it waits in box 1 for the next session.
- Each answer is saved immediately, so leaving mid-session keeps the answers given so far.

## Data Model

`decks`
| column | type | rules |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| name | text | not null, 1–80 characters |
| created_at | timestamptz | default `now()` |

`cards`
| column | type | rules |
|---|---|---|
| id | uuid | primary key, default `gen_random_uuid()` |
| deck_id | uuid | not null, references `decks(id)` on delete cascade |
| front | text | not null, 1–200 characters |
| back | text | not null, 1–200 characters |
| box | int | not null, default 1, between 1 and 5 |
| created_at | timestamptz | default `now()` |

Row level security is enabled on both tables with no policies, so only the server (using the secret key) can read or write.

## Implementation Decisions

- Test seams (agreed): two pure modules that every test goes through.
  - **Leitner module**: `nextBox(box, correct)` returns the new box; `studyOrder(cards)` returns the cards in study order.
  - **Validation module**: `validateCard({front, back})` and `validateDeckName(name)` return either the trimmed values or a list of error messages.
- Server actions handle all writes (create deck, add card, record answer). Each one validates with the validation module and, for answers, reads the card's current box and computes the new box with the Leitner module.
- Pages are server components that read from Supabase; only the study card (flip, buttons, progress) is a client component, and it calls a server action to record each answer.
- Supabase access goes through one server-only data module that creates the client from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
- No login. One shared set of decks per deployment.

## Testing Decisions

- Good tests check behaviour through the public interface of the two seams (inputs in, outputs out), never internals, and use expected values written from this PRD, not recomputed.
- Tested with Vitest: the Leitner module and the validation module (at least the six cases listed in the brief, plus boundaries).
- Database and UI are checked by hand on `npm run dev` and on the live Vercel URL. No database mocks.

## Out of Scope

- Login, accounts, or sharing between users
- Editing or deleting decks or cards (deleting a deck is a stretch goal)
- Images, rich text, import or export
- Statistics pages, charts, streaks, reminders, per-box counts
- Re-showing missed cards in the same session
- Spaced repetition by date (cards are not scheduled by days; order is by box only)
- Any paid service or API key other than Supabase

## Further Notes

- Supabase's free plan pauses inactive projects; restore it from the dashboard if the live app stops working.
- Grill-me decisions are recorded in `docs/grill-me.md`.
