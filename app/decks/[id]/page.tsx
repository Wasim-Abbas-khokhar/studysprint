import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getDeck, listCards } from "@/lib/db";
import { isUuid } from "@/lib/validation";
import { NewCardForm } from "@/components/NewCardForm";


async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = isUuid(id) ? await getDeck(id) : null;
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <h1 className="text-3xl font-bold">{deck.name}</h1>
      <p>{cards.length} {cards.length === 1 ? "card" : "cards"}</p>
      {cards.length > 0 && (
        <Link href={`/decks/${deck.id}/study`} className="self-start rounded border px-4 py-2">Study this deck</Link>
      )}
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Add a card</h2>
        <NewCardForm deckId={deck.id} />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards</h2>
        {cards.length === 0 ? <p>No cards yet.</p> : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li key={card.id} className="rounded border px-4 py-3">
                <p className="font-medium">{card.front}</p>
                <p>{card.back}</p>
                <p className="text-sm">Box {card.box}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <Link href="/">← All decks</Link>
      <Suspense fallback={<p>Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}
