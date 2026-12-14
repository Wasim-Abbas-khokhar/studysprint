import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards } from "@/lib/db";
import { studyOrder } from "@/lib/leitner";
import { isUuid } from "@/lib/validation";
import { DbProblem } from "@/components/DbProblem";
import { StudySession } from "@/components/StudySession";
import { Shell, buttonStyles } from "@/components/ui";

async function Study({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  let deck, rawCards;
  try {
    deck = isUuid(id) ? await getDeck(id) : null;
    rawCards = deck ? await listCards(deck.id) : [];
  } catch (error) {
    return <DbProblem error={error} />;
  }
  if (!deck) notFound();
  // Order is fixed when the session starts (PRD: each card once, lowest box first).
  const cards = studyOrder(rawCards);

  if (cards.length === 0) {
    return (
      <section className="flex flex-col gap-4">
        <h1 className="font-serif text-4xl font-bold break-words">{deck.name}</h1>
        <p className="text-lg">Add a card before you study.</p>
        <Link href={`/decks/${deck.id}`} className={`${buttonStyles.primary} self-start`}>Add a card</Link>
      </section>
    );
  }
  const sessionCards = cards.map(({ id, front, back, box }) => ({ id, front, back, box }));
  return <StudySession deckId={deck.id} deckName={deck.name} cards={sessionCards} />;
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <Shell back={{ href: "/", label: "All decks" }}>
      <Suspense fallback={<p className="text-ink-soft">Sorting cards by box…</p>}>
        <Study params={params} />
      </Suspense>
    </Shell>
  );
}
