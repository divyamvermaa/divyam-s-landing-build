import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  BookButton,
  Eyebrow,
  ReplyLine,
  SectionHeading,
  SectionSub,
} from "@/components/landing/shared";
import { HOME_COLLECTION_HOURS, WHATSAPP_MESSAGES } from "@/config/site";
import {
  PACKAGES,
  PACKAGE_TABS,
  PARENTS_CARD_PACKAGE,
  REASON_PACKAGES,
  type PackageName,
} from "@/data/packages";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";
import { cn } from "@/lib/utils";

const HOME_STEPS = [
  "Send their name, address and the test on WhatsApp. A photo of the prescription is enough.",
  "We reply with the full price and a time. Pay it in full by UPI and the visit is booked.",
  "Our collection person reaches their home in Ara and takes the sample.",
  "The report comes to the WhatsApp number that booked it, and to their doctor if you want it sent there.",
];

/** Section 6. Home collection for parents in Ara; the steps work for local bookings too. */
export function HomeCollectionSection() {
  return (
    <section
      id="home-collection"
      aria-labelledby="home-collection-heading"
      className="scroll-section bg-background"
    >
      <div className="section-shell">
        <Eyebrow>Home collection</Eyebrow>
        <SectionHeading id="home-collection-heading">
          Parents in Ara, and you can't be there?
        </SectionHeading>
        <SectionSub>
          They will tell you everything is fine. They will not go to a lab on their own. Book it
          from where you are, and they do not have to leave the house.
        </SectionSub>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {HOME_STEPS.map((step, index) => (
            <li key={step} className="rounded-xl border border-border bg-surface p-5">
              <span
                className="inline-flex size-10 items-center justify-center rounded-full bg-primary font-display text-xl font-semibold text-primary-foreground"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <p className="mt-4 text-base leading-relaxed">
                <span className="sr-only">Step {index + 1}: </span>
                {step}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed">
          Home collection is paid in full before the visit, by UPI, from wherever you are. Your
          parents are never asked for money at the door.
        </p>

        <div className="mt-6 max-w-3xl rounded-xl bg-mist p-5">
          <p className="text-base leading-relaxed">
            Collection charge {HOME_COLLECTION_CHARGE}, excluding the test price. Anywhere in Ara,{" "}
            {HOME_COLLECTION_HOURS}, all seven days.
          </p>
        </div>

        <BookButton
          message={WHATSAPP_MESSAGES.parents}
          section="home_collection"
          className="mt-8 w-full sm:w-auto"
        >
          Book for your parents
        </BookButton>
        <ReplyLine />
        <p className="mt-6 max-w-3xl text-base leading-relaxed">
          Same four steps, same {HOME_COLLECTION_CHARGE}. Booking for yourself works exactly the
          same way.
        </p>
      </div>
    </section>
  );
}

/** Section 7. Tabs by who the visitor is worried about. No badges, countdowns or discounts. */
export function PackagesSection() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const parents = PACKAGES[PARENTS_CARD_PACKAGE];

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="scroll-section bg-background"
    >
      <div className="section-shell pt-0 sm:pt-0 lg:pt-0">
        <Eyebrow>Health checks</Eyebrow>
        <SectionHeading id="packages-heading">One full check, once a year.</SectionHeading>
        <SectionSub>
          Most of what a full check finds was not troubling anyone yet. That is exactly why it is
          worth finding.
        </SectionSub>

        <div role="tablist" aria-label="Who the check is for" className="mt-8 flex flex-wrap gap-2">
          {PACKAGE_TABS.map((tab, index) => (
            <button
              key={tab.tab}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={active === index}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                const next =
                  (active + (event.key === "ArrowRight" ? 1 : -1) + PACKAGE_TABS.length) %
                  PACKAGE_TABS.length;
                setActive(next);
                document.getElementById(`${baseId}-tab-${next}`)?.focus();
              }}
              className={cn(
                "focus-ring min-h-12 rounded-full border px-5 text-base font-semibold transition-colors",
                active === index
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-primary hover:border-primary",
              )}
            >
              {tab.tab}
            </button>
          ))}
        </div>

        {PACKAGE_TABS.map((tab, index) => (
          // Every panel is in the prerendered HTML; inactive ones are only hidden.
          <div
            key={tab.tab}
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            hidden={active !== index}
            className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {tab.cards.map((card) => (
              <PackageCard key={card.package} name={card.package} line={card.line} />
            ))}
          </div>
        ))}

        <p className="mt-6 text-lg leading-relaxed">
          Booked for a reason, not a routine?{" "}
          {REASON_PACKAGES.map((name, index) => (
            <span key={name}>
              {name} {PACKAGES[name].price}.{index < REASON_PACKAGES.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="mt-8 rounded-xl border-2 border-brass bg-surface p-5 sm:p-7">
          <p className="font-display text-2xl font-semibold text-primary">
            Parents in Ara, and you can't be there?
          </p>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">
            Book the Senior Citizen check at {parents.price}. We take the sample at their home for{" "}
            {HOME_COLLECTION_CHARGE}, and the report comes to the WhatsApp number that booked it.
          </p>
          <BookButton
            message={WHATSAPP_MESSAGES.parents}
            section="packages_parents"
            className="mt-5 w-full sm:w-auto"
          >
            Book for your parents
          </BookButton>
        </div>

        <p className="mt-8 max-w-3xl text-base leading-relaxed">
          The package price is the sum of the tests inside it. No bundle markup, and no struck-out
          price that was never charged.
        </p>
        <ReplyLine />
      </div>
    </section>
  );
}

function PackageCard({ name, line }: { name: PackageName; line: string }) {
  const item = PACKAGES[name];
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-5">
      <h3 className="font-display text-xl font-semibold text-primary">{item.name}</h3>
      <p className="mt-1 text-[20px] font-bold text-deep-brass tabular-nums">{item.price}</p>
      <p className="mt-2 text-base leading-snug text-foreground">{line}</p>
      <details className="price-details mt-3">
        <summary className="focus-ring inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-semibold text-primary underline underline-offset-4">
          Tests inside
          <ChevronDown className="details-chevron size-4" aria-hidden="true" />
        </summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-snug">
          {item.tests.map((test) => (
            <li key={test}>{test}</li>
          ))}
        </ul>
      </details>
      <div className="mt-auto pt-5">
        <BookButton
          message={WHATSAPP_MESSAGES.package(item.name)}
          section="packages"
          className="w-full"
        >
          Book on WhatsApp
        </BookButton>
      </div>
    </article>
  );
}

const PEOPLE = [
  {
    name: "Pramod Verma",
    qualification: "DMLT",
    role: "Runs the tests. With this lab since 1999.",
  },
  {
    name: "Anjani Verma",
    qualification: "CMLT",
    role: "Runs the tests. With this lab since 2018.",
  },
  {
    name: "Dr Juned Ahmad",
    qualification: "MBBS, MD (PAT)",
    role: "Reviews and signs every report before it goes out.",
  },
];

/** Section 8. No photographs: names, qualifications and years. */
export function PeopleSection() {
  return (
    <section id="people" aria-labelledby="people-heading" className="scroll-section bg-background">
      <div className="section-shell pt-0 sm:pt-0 lg:pt-0">
        <Eyebrow>Who handles your sample</Eyebrow>
        <SectionHeading id="people-heading">
          Your sample is handled by trained technologists and checked by a pathologist.
        </SectionHeading>
        <SectionSub>
          At most places you never find out who touched it. Here are the three people every report
          passes through, and the rules they work to.
        </SectionSub>

        <ul className="mt-8 max-w-3xl divide-y divide-brass/50 border-y border-brass/50">
          {PEOPLE.map((person) => (
            <li key={person.name} className="py-5">
              <p className="font-display text-[20px] font-semibold text-primary">{person.name}</p>
              <p className="mt-0.5 text-[19px] font-bold tracking-wide text-deep-brass">
                {person.qualification}
              </p>
              <p className="mt-1 text-base leading-snug">{person.role}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed">
          Your report carries the technologist's signature and the doctor's. That is the second
          check the hero promises. Samples are handled under standard laboratory protocol, and
          everything that touches your sample is destroyed under our biomedical waste
          authorisation, so nothing used on it reaches anyone else. The certificate is in the
          next section.
        </p>
      </div>
    </section>
  );
}

/**
 * Section 9. Reviews: cut from the first launch.
 *
 * The slot is meant to show the live Google reviews block and stay hidden while the
 * Business Profile has fewer than 10 real reviews. Reviews are never typed into this
 * repo. Wiring the live count needs a Google Places API key held server-side, which
 * this build deliberately does not have, so the slot renders nothing until the owner
 * decides how to connect it.
 */
export const MIN_REVIEWS_TO_SHOW = 10;

export function ReviewsSlot() {
  return null;
}
