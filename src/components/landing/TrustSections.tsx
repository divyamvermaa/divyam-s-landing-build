import { BookButton, Eyebrow, SectionHeading, SectionSub } from "@/components/landing/shared";
import { HOME_COLLECTION_HOURS, WHATSAPP_MESSAGES } from "@/config/site";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";

// Only true, checkable numbers. No "patients served" until someone counts.
const PROOF = [
  { figure: "27 years", line: "Same family, same lab, since 1999" },
  { figure: "226 tests", line: "Searchable, from sugar to biopsy" },
  { figure: "Tested in Ara", line: "Routine tests done in our own lab, not sent out" },
  { figure: HOME_COLLECTION_CHARGE, line: "Home collection, anywhere in Ara" },
];

/** Section 3. Plain numbers, never animated counters. */
export function ProofStrip() {
  return (
    <section aria-label="The lab in numbers" className="border-b border-border bg-background">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-5 py-8 sm:px-8 lg:grid-cols-4 lg:px-10">
        {PROOF.map((item) => (
          <li key={item.figure}>
            <p className="font-display text-[1.9rem] leading-none font-medium text-primary sm:text-[2.4rem]">
              {item.figure}
            </p>
            <p className="mt-2 text-[15px] leading-snug text-muted-foreground">{item.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Section 4. The two questions people arrive with, each straight to WhatsApp. */
export function HelpCards() {
  const cards = [
    {
      title: "Not sure which test you need?",
      body: "Send a photo of your prescription, or just tell us your concern on WhatsApp. We reply with the test and the full price.",
      button: "Send on WhatsApp",
      message: WHATSAPP_MESSAGES.prescription,
      section: "help_prescription",
    },
    {
      title: "Too unwell to come in?",
      body: `We take the sample at home, anywhere in Ara, ${HOME_COLLECTION_HOURS}.`,
      button: "Book a home visit",
      message: WHATSAPP_MESSAGES.homeCollection,
      section: "help_home_visit",
    },
  ];
  return (
    <section aria-label="Quick help" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:px-8 md:grid-cols-2 lg:px-10">
        {cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col rounded-3xl border border-border bg-mist p-6 sm:p-8"
          >
            <h2 className="font-display text-[1.9rem] leading-tight font-medium">{card.title}</h2>
            <p className="mt-3 max-w-md text-[17px] leading-relaxed text-muted-foreground">
              {card.body}
            </p>
            <div className="mt-auto pt-6">
              <BookButton
                message={card.message}
                section={card.section}
                className="w-full sm:w-auto"
              >
                {card.button}
              </BookButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const ROWS = [
  ["Where your sample is tested", "Another city", "Our own lab, same building"],
  [
    "Routine report (sugar, liver, kidney)",
    "Usually next day or later",
    "Most the same day, time told upfront",
  ],
  ["Prices before you come", "Often not shown", "Every package priced here"],
];

/** Section 6. No competitor named. */
export function CompareSection() {
  return (
    <section
      id="report-time"
      aria-labelledby="compare-heading"
      className="scroll-section bg-background"
    >
      <div className="section-shell">
        <Eyebrow>Why our reports come faster</Eyebrow>
        <SectionHeading id="compare-heading">
          Why wait till tomorrow <em className="text-primary">for a routine test?</em>
        </SectionHeading>
        <SectionSub>
          Collection centres send even routine samples to another city. We test them here.
        </SectionSub>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
          <table className="compare-table w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="text-sm text-muted-foreground">
                <th scope="col" className="p-4 font-semibold sm:p-5">
                  <span className="sr-only">What</span>
                </th>
                <th scope="col" className="p-4 font-semibold sm:p-5">
                  A collection centre that sends samples out
                </th>
                <th scope="col" className="ours p-4 font-semibold text-ours-ink sm:p-5">
                  Divyam Diagnostics
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([what, them, us]) => (
                <tr key={what} className="border-t border-border text-[16px] sm:text-[17px]">
                  <th scope="row" className="p-4 font-normal sm:p-5">
                    {what}
                  </th>
                  <td className="p-4 sm:p-5">{them}</td>
                  <td className="ours p-4 sm:p-5">{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Some tests, like thyroid, vitamins and cultures, take 1 to 3 days at any lab. We tell you
          the time when you book.
        </p>
      </div>
    </section>
  );
}
