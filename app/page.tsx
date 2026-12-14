import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/db";
import { NewDeckForm } from "@/components/NewDeckForm";
import { Shell } from "@/components/ui";
import { DbProblem } from "@/components/DbProblem";

async function DeckList() {
  await connection(); // always read fresh data at request time
  let decks;
  try {
    decks = await listDecks();
  } catch (error) {
    return <DbProblem error={error} />;
  }
  if (decks.length === 0) {
    return <p className="text-ink-soft">No decks yet. Name one above to start adding cards.</p>;
  }
  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`}
            className="index-card block rounded-sm border-l-4 border-accent px-5 py-4 font-serif text-xl hover:border-accent-deep">
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <Shell>
      <header className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl font-bold leading-tight">Your decks</h1>
        <p className="max-w-prose text-ink-soft">
          Get a card right and it moves up a box. Miss it and it goes back to box 1, so it comes up first next time.
        </p>
      </header>
      <NewDeckForm />
      <Suspense fallback={<p className="text-ink-soft">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </Shell>
  );
}
