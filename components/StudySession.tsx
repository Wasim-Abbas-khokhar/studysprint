"use client";

import { useState } from "react";
import Link from "next/link";
import { recordAnswerAction } from "@/app/actions";
import { BoxPips, Button, buttonStyles } from "./ui";

type SessionCard = { id: string; front: string; back: string; box: number };

function Face({ side, text, box, back = false }: { side: string; text: string; box: number; back?: boolean }) {
  return (
    <div className={`flip-face index-card flex min-h-72 flex-col rounded-sm px-6 pb-6 sm:min-h-80 ${back ? "flip-back" : ""}`}>
      <div className="flex h-[3.2rem] items-center justify-between text-sm text-ink-soft">
        <span>{side}</span>
        <BoxPips box={box} />
      </div>
      <p className="flex flex-1 items-center justify-center py-6 text-center font-serif text-2xl leading-snug break-words sm:text-3xl">
        {text}
      </p>
    </div>
  );
}

export function StudySession({ deckId, deckName, cards }: { deckId: string; deckName: string; cards: SessionCard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-5">
        <h1 className="font-serif text-4xl font-bold">Session complete</h1>
        <p className="text-lg">
          You got {correctCount} of {cards.length} right.
          {correctCount < cards.length
            ? " Missed cards are back in box 1 and will come up first next time."
            : " Every card moved up a box."}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={`/decks/${deckId}/study`} className={buttonStyles.primary}>Study again</a>
          <Link href={`/decks/${deckId}`} className={buttonStyles.quiet}>Back to {deckName}</Link>
        </div>
      </section>
    );
  }

  const card = cards[index];

  async function answer(correct: boolean) {
    setSaving(true);
    setError(null);
    try {
      const result = await recordAnswerAction(card.id, correct);
      if (!result.ok) return setError(result.error);
      if (correct) setCorrectCount((n) => n + 1);
      setFlipped(false);
      setIndex((i) => i + 1);
    } catch {
      setError("Your answer wasn't saved. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-serif text-xl font-bold break-words">{deckName}</h1>
          <p className="shrink-0 text-sm text-ink-soft" aria-live="polite">Card {index + 1} of {cards.length}</p>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <div className="h-full bg-accent transition-[width]" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>

      <button type="button" onClick={() => setFlipped((f) => !f)} className="flip rounded-sm text-left"
        aria-label={flipped ? `Answer: ${card.back}. Press to see the question again.` : `Question: ${card.front}. Press to see the answer.`}>
        <div className="flip-inner" data-flipped={flipped}>
          <Face side="Question" text={card.front} box={card.box} />
          <Face side="Answer" text={card.back} box={card.box} back />
        </div>
      </button>

      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="quiet" disabled={saving} onClick={() => answer(false)} className="py-3.5 text-lg">Missed it</Button>
          <Button disabled={saving} onClick={() => answer(true)} className="py-3.5 text-lg">Got it</Button>
        </div>
      ) : (
        <Button variant="quiet" onClick={() => setFlipped(true)} className="py-3.5 text-lg">Show answer</Button>
      )}
      <p aria-live="assertive" className="min-h-5 text-sm font-medium text-error">{error}</p>
    </section>
  );
}
