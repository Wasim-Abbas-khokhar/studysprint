# Grill-me session (StudySprint)

Run with `/mattpocock-skills:grill-me` using the prompt from Part 2.1 of the brief.
Eight questions, each with the recommended answer and the decision taken.

| # | Question | Recommended | Decision |
|---|----------|-------------|----------|
| 1 | Study session shape | Show every card in the deck once, lowest box first; session ends with a "done" screen | Accepted |
| 2 | Order of cards in the same box | Oldest card first (by creation time) | Accepted: deterministic and testable |
| 3 | How the learner answers | Card flips to reveal the back; learner self-grades "Got it" / "Missed it" | Accepted: no fuzzy text matching |
| 4 | Missed cards inside a session | Re-queue a missed card at the end of the current session | **Disagreed** (see below) |
| 5 | Deck name rules | Required, trimmed, 1–80 characters, duplicates allowed | Accepted |
| 6 | Card text rules | Front and back required, trimmed, max 200 characters each, checked on the server | Accepted |
| 7 | Managing content | Add delete-card and edit-card so typos can be fixed | **Cut**: out of scope for a 2-hour build |
| 8 | Data access | All database calls in server code with the secret key; RLS on with no policies | Accepted |

## The disagreement (Q4)

The recommendation was to put a missed card back at the end of the current session.
I said no. The Leitner rule already handles a miss: the card drops to box 1, so it is
first in line next session. Re-queueing makes the session potentially endless, adds
a second ordering rule, and doubles the test surface. A session stays "every card once,
in box order", which is one pure function.

## Scope cuts (Part 2.2)

Removed from the decision list: login/accounts/sharing, editing or deleting decks and
cards, images/rich text/import/export, statistics/streaks/reminders, per-box counts,
and anything that needs a paid service or a key other than Supabase.
