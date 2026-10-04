import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bean,
  Droplet,
  HeartPulse,
  Shield,
  Stethoscope,
  Sun,
  Thermometer,
  Venus,
  X,
  type LucideIcon,
} from "lucide-react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { Button } from "@/components/ui/button";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { FULL_BODY_PACKAGES, SAME_DAY_PACKAGES, type HealthPackage } from "@/data/packages";
import { CONCERN_TEST_GROUPS, TEST_CATALOGUE, getTestByName, type TestLocation } from "@/data/tests";

const locationLabels: Record<TestLocation, string> = {
  own: "Tested in our own lab in Ara",
  partner: "Tested at our NABL-accredited partner labs",
};

export function FindTestSection() {
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeSearch(query.trim());
  const hasSearch = normalizedQuery.length >= 2;
  const results = hasSearch
    ? TEST_CATALOGUE.filter((test) =>
        [test.name, ...test.keywords].some((term) => normalizeSearch(term).includes(normalizedQuery)),
      )
    : [];

  return (
    <section id="tests" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">Find your test</h2>
        <label htmlFor="test-search" className="sr-only">Search tests</label>
        <div className="relative mt-8">
          <input
            id="test-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a test, e.g. CBC, sugar, thyroid"
            className="focus-ring min-h-14 w-full rounded-md border border-border bg-surface px-4 pr-14 text-base text-foreground placeholder:text-foreground/65 sm:text-lg"
          />
          {query ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setQuery("")}
              aria-label="Clear test search"
              className="absolute right-2 top-1/2 size-11 -translate-y-1/2 text-primary"
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          ) : null}
        </div>

        <div className="mt-5" aria-live="polite">
          {hasSearch && results.length > 0 ? (
            <>
              <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm leading-relaxed sm:text-base">
                <span className="inline-flex items-center gap-2"><TestMarker location="own" /> Tested in our own lab in Ara</span>
                <span className="inline-flex items-center gap-2"><TestMarker location="partner" /> Tested at our NABL-accredited partner labs</span>
              </p>
              <ul className="mt-5 flex max-h-[360px] flex-wrap content-start gap-2 overflow-y-auto rounded-md border border-border bg-surface p-3">
                {results.map((test) => (
                  <li key={`${test.department}-${test.name}`} className="inline-flex min-h-10 items-center gap-2 rounded-md bg-mist px-3 py-2 text-base leading-snug">
                    <TestMarker location={test.location} />
                    <span>{test.name}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : hasSearch ? (
            <p className="text-foreground">No test found for &quot;{query.trim()}&quot;.</p>
          ) : null}
        </div>

        <div className="mt-10">
          <p className="text-lg leading-relaxed">Can't find your test? Message us.</p>
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.testEnquiry}
            section="find_test"
            label="Ask about the test now"
            className="booking-button focus-ring mt-5 px-6 text-base sm:text-lg"
          >
            Ask about the test now
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase().replace(/[\s.\-/]/g, "");
}

function TestMarker({ location }: { location: TestLocation }) {
  return (
    <span
      role="img"
      aria-label={locationLabels[location]}
      className={location === "own" ? "size-2.5 shrink-0 rounded-full bg-primary" : "size-2.5 shrink-0 rounded-full border-2 border-primary"}
    />
  );
}

export function PackagesSection() {
  return (
    <section id="packages" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">Health checkup packages</h2>
        <PackageCards packages={SAME_DAY_PACKAGES} gridClassName="mt-8 lg:grid-cols-4" />
        <PackageGroup
          title="Full body packages"
          description="Routine tests the same day. Specialised tests in 3 to 5 days."
          packages={FULL_BODY_PACKAGES}
          gridClassName="lg:grid-cols-3"
        />

        <div className="mt-10 rounded-md border border-border border-l-[3px] border-l-brass bg-surface p-5 sm:p-6">
          <p className="leading-relaxed"><strong>Couple or Family:</strong> book any package for two people. One home visit, so the ₹150 collection charge is paid only once.</p>
        </div>
        <p className="mt-6 leading-relaxed">
          Not sure which one fits?{" "}
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.general}
            section="packages_help"
            label="Send us your age and concern on WhatsApp"
            className="focus-ring font-semibold text-primary underline underline-offset-4"
          >
            Send us your age and concern on WhatsApp
          </WhatsAppButton>
          . We'll suggest one.
        </p>
      </div>
    </section>
  );
}

function PackageGroup({
  title,
  description,
  packages,
  gridClassName,
}: {
  title: string;
  description: string;
  packages: HealthPackage[];
  gridClassName: string;
}) {
  return (
    <div className="mt-12">
      <h3 className="font-display text-2xl font-semibold text-primary sm:text-3xl">{title}</h3>
      <p className="mt-3 leading-relaxed">{description}</p>
      <PackageCards packages={packages} gridClassName={`mt-6 ${gridClassName}`} />
    </div>
  );
}

function PackageCards({ packages, gridClassName }: { packages: HealthPackage[]; gridClassName: string }) {
  return (
    <div className={`grid gap-5 md:grid-cols-2 ${gridClassName}`}>
      {packages.map((item) => (
        <article key={item.name} className="flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
          <div>
            <h4 className="font-display text-2xl font-semibold text-primary">{item.name}</h4>
            <p className="mt-5 leading-relaxed"><strong>For:</strong> {item.forWhom}</p>
            <p className="mt-3 leading-relaxed"><strong>Includes:</strong> {item.includes}</p>
          </div>
          <div className="mt-auto pt-6">
            <p className="font-display text-3xl font-bold text-primary">{item.price}</p>
            <span className="mt-4 inline-flex rounded-md bg-mist px-3 py-2 text-sm font-semibold text-primary">Home collection available</span>
            <WhatsAppButton
              message={WHATSAPP_MESSAGES.package(item.name)}
              section="packages"
              label={item.name}
              className="booking-button focus-ring mt-6 w-full px-5 text-base"
            >
              Book this package
            </WhatsAppButton>
          </div>
        </article>
      ))}
    </div>
  );
}

type HowStep = {
  number: number;
  title: string;
  description: string;
};

const HOW_STEPS: HowStep[] = [
  {
    number: 1,
    title: "Message us",
    description: "Send your test name or a photo of your prescription on WhatsApp. We'll confirm the price and when your report will be ready.",
  },
  {
    number: 2,
    title: "Give your sample",
    description: "Walk into our lab, or book home collection and a trained collector comes to you.",
  },
  {
    number: 3,
    title: "Get your report",
    description: "Collect it at our counter, or we'll deliver it to your doctor.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">How it works</h2>
        <ol className="mt-9 grid gap-5 lg:grid-cols-3">
          {HOW_STEPS.map((step) => (
            <li key={step.number}>
              <div className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">{step.number}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-primary">{step.title}</h3>
                  <p className="mt-2 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.general}
            section="how_it_works"
            label="Book on WhatsApp"
            className="booking-button focus-ring px-7 text-lg"
          >
            Book on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

type Concern = {
  label: string;
  icon: LucideIcon;
};

const CONCERNS: Concern[] = [
  { label: "Fever", icon: Thermometer },
  { label: "Diabetes", icon: Droplet },
  { label: "Heart", icon: HeartPulse },
  { label: "Liver", icon: Activity },
  { label: "Kidney", icon: Bean },
  { label: "Thyroid", icon: Shield },
  { label: "Vitamins", icon: Sun },
  { label: "Women's health", icon: Venus },
  { label: "Before surgery", icon: Stethoscope },
];

export function ConcernsSection() {
  const [openConcern, setOpenConcern] = useState<string | null>(null);
  const [columnCount, setColumnCount] = useState(2);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateColumns = () => setColumnCount(window.innerWidth >= 1024 ? 5 : window.innerWidth >= 640 ? 3 : 2);
    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => {
    if (!openConcern || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  }, [openConcern, columnCount]);

  const rows = Array.from({ length: Math.ceil(CONCERNS.length / columnCount) }, (_, index) =>
    CONCERNS.slice(index * columnCount, (index + 1) * columnCount),
  );

  return (
    <section id="concerns" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">What's bothering you?</h2>
        <div className="mt-9 space-y-3">
          {rows.map((row, rowIndex) => {
            const openGroup = row.find((concern) => concern.label === openConcern);
            return (
              <div key={rowIndex} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {row.map(({ label, icon: Icon }) => {
                  const isOpen = label === openConcern;
                  return (
                    <Button
                      key={label}
                      type="button"
                      variant="outline"
                      aria-expanded={isOpen}
                      aria-controls={`concern-panel-${slugify(label)}`}
                      onClick={() => setOpenConcern(isOpen ? null : label)}
                      className={`focus-ring flex min-h-22 h-auto flex-col items-center justify-center gap-2 whitespace-normal rounded-md bg-surface p-3 text-center text-base font-semibold text-primary ${isOpen ? "border-2 border-primary" : "border border-border"}`}
                    >
                      <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
                      <span>{label}</span>
                    </Button>
                  );
                })}
                {openGroup ? <ConcernPanel key={openGroup.label} label={openGroup.label} panelRef={panelRef} /> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ConcernPanel({ label, panelRef }: { label: string; panelRef: React.RefObject<HTMLDivElement | null> }) {
  const group = CONCERN_TEST_GROUPS.find((item) => item.label === label);
  if (!group) return null;

  return (
    <div
      ref={panelRef}
      id={`concern-panel-${slugify(label)}`}
      className="col-span-full rounded-md border border-border bg-surface p-5"
    >
      <h3 className="font-display text-2xl font-semibold text-primary">{group.heading}</h3>
      <ul className="mt-5 flex flex-wrap gap-2">
        {group.tests.map((name) => {
          const item = getTestByName(name);
          if (!item) return null;
          return (
            <li key={name} className="inline-flex min-h-10 items-center gap-2 rounded-md bg-mist px-3 py-2 text-base leading-snug">
              <TestMarker location={item.location} />
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-[15px] leading-relaxed">Your doctor's prescription decides the final tests.</p>
      <WhatsAppButton
        message={WHATSAPP_MESSAGES.concern(label.toLocaleLowerCase())}
        section="concerns"
        label={label}
        className="booking-button focus-ring mt-5 px-6 text-base"
      >
        Book these tests on WhatsApp
      </WhatsAppButton>
    </div>
  );
}

function slugify(value: string) {
  return value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}