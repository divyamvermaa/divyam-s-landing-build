import type { ReactNode } from "react";

import { SiteFooter } from "@/components/landing/ClosingSections";
import { SiteHeader } from "@/components/landing/HeaderHero";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader logoHref="/" />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <p>
          <a
            href="/"
            className="focus-ring font-semibold text-primary underline underline-offset-4"
          >
            Back to the home page
          </a>
        </p>
        <h1 className="mt-6 font-display text-4xl leading-tight font-semibold text-primary sm:text-5xl">
          {title}
        </h1>
        {updated ? <p className="mt-3 text-base">Last updated {updated}</p> : null}
        <div className="legal-body mt-8">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
