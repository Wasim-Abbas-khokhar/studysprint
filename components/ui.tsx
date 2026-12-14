import Link from "next/link";
import type { ComponentProps } from "react";

const base = "inline-flex items-center justify-center rounded-md px-4 py-2.5 font-medium transition-colors disabled:opacity-60";

export const buttonStyles = {
  primary: `${base} bg-accent text-white hover:bg-accent-deep`,
  quiet: `${base} border border-ink/25 bg-card text-ink hover:border-ink/60`,
};

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: keyof typeof buttonStyles }) {
  return <button className={`${buttonStyles[variant]} ${className}`} {...props} />;
}

export function Shell({ children, back }: { children: React.ReactNode; back?: { href: string; label: string } }) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-5 py-8 sm:py-12">
      <nav className="flex items-baseline justify-between text-sm">
        <Link href="/" className="font-serif text-lg font-bold text-ink">StudySprint</Link>
        {back && <Link href={back.href} className="text-ink-soft underline-offset-4 hover:underline">{back.label}</Link>}
      </nav>
      {children}
    </main>
  );
}

/** Five pips, filled up to the card's box: where the card sits in the Leitner file. */
export function BoxPips({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
      <span className="flex gap-1" aria-hidden>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`h-2.5 w-2.5 rounded-sm ${n <= box ? "bg-accent" : "border border-ink/25"}`} />
        ))}
      </span>
      Box {box}
    </span>
  );
}

export const inputStyles = "w-full rounded-md border border-ink/25 bg-card px-3 py-2.5 text-base text-ink placeholder:text-ink-soft/70 focus:border-accent";
