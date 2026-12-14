import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards } from "@/lib/db";
import { isUuid } from "@/lib/validation";
import { DbProblem } from "@/components/DbProblem";
import { NewCardForm } from "@/components/NewCardForm";
import { BoxPips, Shell, buttonStyles } from "@/components/ui";

async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  let deck, cards;
  try {
    deck = isUuid(id) ? await getDeck(id) : null;
    cards = deck ? await listCards(deck.id) : [];
  } catch (error) {
    return <DbProblem error={error} />;
  }
  if (!deck) notFound();

  return (
    <>
      <header className="flex flex-col gap-4">
        <h1 className="font-serif text-4xl font-bold leading-tight break-words">{deck.name}</h1>
        <div className="flex flex-wrap items-center gap-4">
          {cards.length > 0 && (
            <Link href={`/decks/${deck.id}/study`} className={buttonStyles.primary}>Study {cards.length === 1 ? "1 card" : `${cards.length} cards`}</Link>
          )}
          {cards.length === 0 && <p className="text-ink-soft">Add your first card below, then you can study.</p>}
        </div>
      </header>

      <section className="flex flex-col gap-4 rounded-md border border-ink/15 bg-card/60 p-5">
        <h2 className="font-serif text-2xl font-bold">Add a card</h2>
        <NewCardForm deckId={deck.id} />
      </section>

      {cards.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl font-bold">Cards</h2>
          <ul className="flex flex-col gap-3">
            {cards.map((card) => (
              <li key={card.id} className="index-card flex flex-col gap-1 rounded-sm px-5 pb-4 pt-3">
                <p className="flex min-h-10 items-center font-serif text-lg font-bold break-words">{card.front}</p>
                <p className="font-serif leading-[1.9rem] break-words">{card.back}</p>
                <BoxPips box={card.box} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <Shell back={{ href: "/", label: "All decks" }}>
      <Suspense fallback={<p className="text-ink-soft">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </Shell>
  );
}
