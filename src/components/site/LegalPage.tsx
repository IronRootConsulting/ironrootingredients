import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Wordmark } from "./Wordmark";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-concrete">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <Link to="/" aria-label="IronRoot Ingredients home">
          <Wordmark />
        </Link>
        <Link to="/" className="mono-label text-gold-strong hover:text-navy">
          Back to Home
        </Link>
      </div>

      <main className="border-t border-border bg-white">
        <div className="shell max-w-3xl py-16">
          <h1 className="text-3xl text-navy md:text-4xl">{title}</h1>
          <p className="mono-label mt-4 text-steel">Last updated {updated}</p>
          <div className="mt-10 space-y-8 text-base leading-relaxed text-graphite/85">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

export function LegalHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-xl text-navy">{children}</h2>;
}
