# 02: Add cards to a deck, with validation

**What to build:** From the deck list a student opens a deck, sees its cards (front, back, and box), and adds a new card with a front and back. The card is saved in Supabase in box 1. Invalid input is rejected on the server with the exact PRD messages, shown next to the form.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Adding a card shows it on the deck page with "Box 1"
- [ ] Empty front → "Front is required"; empty back → "Back is required"; both empty → both errors
- [ ] A 200-character side is accepted; 201 characters → "… must be 200 characters or fewer"
- [ ] Whitespace is trimmed before validation and saving
- [ ] Card validation has unit tests covering the cases above
