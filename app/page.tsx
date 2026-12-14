import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/db";
import { NewDeckForm } from "@/components/NewDeckForm";

async function DeckList() {
  await connection(); // always read fresh data at request time
  const decks = await listDecks();
  if (decks.length === 0) return <p>No decks yet. Create your first one above.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="block rounded border px-4 py-3">{deck.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-6">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <NewDeckForm />
      <h2 className="text-xl font-semibold">Your decks</h2>
      <Suspense fallback={<p>Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
