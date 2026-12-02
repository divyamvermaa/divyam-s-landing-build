import { useId, useState } from "react";
import { Search, X } from "lucide-react";

import { BookButton, OutlineWhatsApp } from "@/components/landing/shared";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { PACKAGES } from "@/data/packages";
import {
  TEST_CHIPS,
  getSearchPrice,
  getTestByName,
  searchTests,
  type DiagnosticTest,
} from "@/data/tests";
import { cn } from "@/lib/utils";

/**
 * Find your test: sits at the end of the health checks section. Approved 3 Dec 2026:
 * no price table on the main page; a single test's price shows only when searched.
 * Never shows where a test runs.
 */
export function FindYourTest() {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [chip, setChip] = useState<string | null>(null);

  const activeChip = TEST_CHIPS.find((item) => item.label === chip);
  const trimmed = query.trim();
  const searchResults = trimmed.length >= 2 ? searchTests(trimmed) : null;

  const chipTests = activeChip
    ? activeChip.tests
        .map((name) => getTestByName(name))
        .filter((test): test is DiagnosticTest => Boolean(test))
    : null;

  return (
    <div className="mt-12 rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <h3 className="font-display text-[1.9rem] leading-tight font-medium">Find your test</h3>
      <p className="mt-2 text-base text-muted-foreground">
        Looking for one test? Search it, or tap what it is for.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Browse tests by need">
        {TEST_CHIPS.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={chip === item.label}
            onClick={() => {
              setChip(chip === item.label ? null : item.label);
              setQuery("");
            }}
            className={cn(
              "focus-ring min-h-11 rounded-full border px-4 text-base font-medium transition-colors",
              chip === item.label
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-primary hover:border-primary",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <label htmlFor={inputId} className="sr-only">
        Search a test
      </label>
      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-primary"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setChip(null);
          }}
          placeholder="Search a test, e.g. CBC, sugar, thyroid, FNAC"
          className={cn(
            "focus-ring min-h-14 w-full rounded-lg border border-border bg-background pl-11 text-[15px] text-foreground placeholder:text-foreground/65 sm:text-lg",
            query ? "pr-14" : "pr-3",
          )}
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="focus-ring absolute top-1/2 right-2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div aria-live="polite">
        {searchResults && searchResults.length === 0 ? (
          <div className="mt-5">
            <p className="text-base leading-relaxed">
              We can arrange most tests. Send the name on WhatsApp.
            </p>
            <OutlineWhatsApp
              message={WHATSAPP_MESSAGES.askPrice(trimmed)}
              section="find_test_none"
              className="mt-3"
            >
              Send on WhatsApp
            </OutlineWhatsApp>
          </div>
        ) : null}
        {searchResults && searchResults.length > 0 ? <TestResults tests={searchResults} /> : null}
        {!searchResults && chipTests && activeChip ? (
          <>
            <TestResults tests={chipTests} />
            {activeChip.package ? <ChipPackage name={activeChip.package} /> : null}
          </>
        ) : null}
      </div>
    </div>
  );
}

function TestResults({ tests }: { tests: DiagnosticTest[] }) {
  return (
    <ul className="mt-5 max-h-[420px] divide-y divide-border overflow-y-auto rounded-lg border border-border">
      {tests.map((test) => {
        const price = getSearchPrice(test);
        return (
          <li
            key={test.name}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3"
          >
            <span className="min-w-0 flex-1 text-base leading-snug">{test.name}</span>
            {price ? (
              <span className="flex items-center gap-3">
                <span className="font-semibold tabular-nums">{price}</span>
                <OutlineWhatsApp
                  message={WHATSAPP_MESSAGES.test(test.name)}
                  section="find_test_book"
                  className="min-h-11"
                >
                  Book
                </OutlineWhatsApp>
              </span>
            ) : (
              <OutlineWhatsApp
                message={WHATSAPP_MESSAGES.askPrice(test.name)}
                section="find_test_ask"
                className="min-h-11"
              >
                Ask the price on WhatsApp
              </OutlineWhatsApp>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function ChipPackage({ name }: { name: keyof typeof PACKAGES }) {
  const item = PACKAGES[name];
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-brass/60 bg-background px-4 py-3">
      <span>
        <span className="block font-semibold text-primary">{item.name}</span>
        <span className="text-[20px] font-bold text-deep-brass tabular-nums">{item.price}</span>
      </span>
      <BookButton message={WHATSAPP_MESSAGES.package(item.name)} section="find_test_package">
        Book on WhatsApp
      </BookButton>
    </div>
  );
}
