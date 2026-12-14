# 03: Study mode with Leitner boxes

**What to build:** On a deck with cards, "Study" starts a session that shows each card once, lowest box first (oldest first within a box). The student flips the card to see the answer, then marks "Got it" (box +1, max 5) or "Missed it" (back to box 1). Each answer is saved right away. After the last card a "Session complete" screen shows the score. An empty deck shows a friendly message instead.

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] Unit tests: box 2 correct → 3; box 5 correct → 5; box 4 wrong → 1; box 1 wrong → 1
- [ ] Unit tests: cards in boxes 3, 1, 2 are ordered 1, 2, 3; same box → oldest first
- [ ] Progress shows "Card N of M"
- [ ] After "Got it" on a box-1 card, the deck page shows it in box 2
- [ ] Empty deck shows "Add a card before you study" instead of a session
