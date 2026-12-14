"use client";

import { useState } from "react";
import Link from "next/link";
import { recordAnswerAction } from "@/app/actions";

type SessionCard = { id: string; front: string; back: string; box: number };

export function StudySession({ deckId, deckName, cards }: { deckId: string; deckName: string; cards: SessionCard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Session complete</h1>
        <p>You got {correctCount} of {cards.length} right.</p>
        <div className="flex gap-3">
          <a href={`/decks/${deckId}/study`} className="rounded border px-4 py-2">Study again</a>
          <Link href={`/decks/${deckId}`} className="rounded border px-4 py-2">Back to deck</Link>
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
      setError("Could not save your answer. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm">{deckName} · Card {index + 1} of {cards.length} · Box {card.box}</p>
      <button type="button" onClick={() => setFlipped((f) => !f)} aria-label={flipped ? "Show question" : "Show answer"}
        className="min-h-48 rounded border p-6 text-xl">
        {flipped ? card.back : card.front}
      </button>
      {flipped ? (
        <div className="flex gap-3">
          <button type="button" disabled={saving} onClick={() => answer(false)} className="flex-1 rounded border px-4 py-3">Missed it</button>
          <button type="button" disabled={saving} onClick={() => answer(true)} className="flex-1 rounded border px-4 py-3">Got it</button>
        </div>
      ) : (
        <button type="button" onClick={() => setFlipped(true)} className="rounded border px-4 py-3">Show answer</button>
      )}
      <p aria-live="polite" className="text-sm text-red-700">{error}</p>
    </section>
  );
}
