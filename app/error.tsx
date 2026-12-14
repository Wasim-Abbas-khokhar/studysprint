"use client";

import Link from "next/link";

// Last-resort error screen, so an unexpected failure keeps the app's look and a way back.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-5 py-12">
      <h1 className="font-serif text-3xl font-bold">Something went wrong</h1>
      <p>The page hit a server error. Try again, and if it keeps happening check the function logs in Vercel.</p>
      <div className="flex gap-3">
        <button type="button" onClick={reset} className="rounded-md bg-accent px-4 py-2.5 font-medium text-white">Try again</button>
        <Link href="/" className="rounded-md border border-ink/25 px-4 py-2.5 font-medium">All decks</Link>
      </div>
    </main>
  );
}
