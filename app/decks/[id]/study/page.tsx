import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards } from "@/lib/db";
import { studyOrder } from "@/lib/leitner";
import { isUuid } from "@/lib/validation";
import { StudySession } from "@/components/StudySession";

async function Study({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = isUuid(id) ? await getDeck(id) : null;
  if (!deck) notFound();
  // Order is fixed when the session starts (PRD: each card once, lowest box first).
  const cards = studyOrder(await listCards(deck.id));

  if (cards.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-bold">{deck.name}</h1>
        <p>Add a card before you study.</p>
        <Link href={`/decks/${deck.id}`}>Go to the deck</Link>
      </>
    );
  }
  const sessionCards = cards.map(({ id, front, back, box }) => ({ id, front, back, box }));
  return <StudySession deckId={deck.id} deckName={deck.name} cards={sessionCards} />;
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-6">
      <Suspense fallback={<p>Shuffling the deck…</p>}>
        <Study params={params} />
      </Suspense>
    </main>
  );
}
