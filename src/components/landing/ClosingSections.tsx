import { useEffect, useState } from "react";
import { ChevronDown, FileCheck2 } from "lucide-react";

import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/ContactButtons";
import {
  BookButton,
  Eyebrow,
  ReplyLine,
  SectionHeading,
  SectionSub,
} from "@/components/landing/shared";
import {
  ADDRESS,
  HOME_COLLECTION_HOURS,
  HOURS,
  MAPS_QUERY,
  PHONE_DISPLAY,
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { FAQ_GROUPS } from "@/data/faq";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";

const CERTIFICATES = [
  { title: "Clinical Establishment Act registration", detail: "Reg. No. BJR-10/2022, provisional" },
  {
    title: "Biomedical waste disposal authorisation",
    detail: "Waste is collected and destroyed properly, not thrown out",
  },
  { title: "Pollution control authorisation", detail: "The lab is cleared by the state board" },
  { title: "Fire safety certificate", detail: "Annual audit, valid to October 2027" },
];

/** Section 10. Heritage next to the documents that prove it. No NABL logo, ever. */
export function HeritageSection() {
  return (
    <section id="since-1999" aria-labelledby="heritage-heading" className="scroll-section bg-mist">
      <div className="section-shell">
        <Eyebrow>Since 1999</Eyebrow>
        <SectionHeading id="heritage-heading">
          In Ara since 1999. Same family, same lab.
        </SectionHeading>
        <SectionSub>
          The lab opened on 3 December 1999 and has been run by the same family since. Pramod ji has
          been testing samples here since the first year.
        </SectionSub>

        {/* Certificate photographs go here when supplied: one image per card, caption under it. */}
        <ul className="certificate-row mt-8">
          {CERTIFICATES.map((certificate) => (
            <li key={certificate.title} className="certificate-card">
              <FileCheck2 className="size-8 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <p className="mt-3 text-base font-semibold leading-snug text-primary">
                {certificate.title}
              </p>
              <p className="mt-1 text-[15px] leading-snug">{certificate.detail}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-base leading-relaxed">
          Registered under GST. Legal name on the registration is Divyam Janch Ghar.
        </p>
      </div>
    </section>
  );
}

/** Section 11. Accordion, all closed, one open at a time. No booking button inside. */
export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-section bg-background">
      <div className="section-shell">
        <SectionHeading id="faq-heading">Ask us anything.</SectionHeading>
        <div className="mt-8 max-w-3xl space-y-10">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-2xl font-semibold text-primary">{group.title}</h3>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {group.items.map((item) => (
                  // A shared `name` makes native <details> exclusive: opening one closes the others.
                  <details key={item.question} name="faq" className="faq-item">
                    <summary className="focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-semibold text-primary">
                      {item.question}
                      <ChevronDown className="details-chevron size-5 shrink-0" aria-hidden="true" />
                    </summary>
                    <p className="pb-4 text-[15px] leading-relaxed text-foreground">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`;

/** Section 12. Where the lab is and how to reach it. */
export function VisitSection() {
  const rows: [string, string][] = [
    ["Address", ADDRESS],
    ["WhatsApp and phone", PHONE_DISPLAY],
    ["Lab timings", HOURS],
    ["Home collection", `${HOME_COLLECTION_HOURS}, anywhere in Ara, ${HOME_COLLECTION_CHARGE}`],
  ];

  return (
    <section id="visit" aria-labelledby="visit-heading" className="scroll-section bg-background">
      <div className="section-shell pt-0 sm:pt-0 lg:pt-0">
        <Eyebrow>Come in, or we come to you</Eyebrow>
        <SectionHeading id="visit-heading">
          Near Ramna Maidan, in front of Montessori School.
        </SectionHeading>
        <SectionSub>
          Ask anyone on Mahavir Tola Road. The lab has been on this street since 1999.
        </SectionSub>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
            {rows.map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="font-semibold text-primary">{label}</dt>
                <dd className="text-base leading-relaxed">
                  {label === "WhatsApp and phone" ? (
                    <CallButton
                      section="visit"
                      label={PHONE_DISPLAY}
                      className="focus-ring underline underline-offset-4"
                    >
                      {PHONE_DISPLAY}
                    </CallButton>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-border bg-mist">
            <iframe
              title="Map showing Divyam Diagnostics, Ramna Maidan, Ara"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full border-0"
              tabIndex={-1}
              aria-hidden="true"
            />
            {/* Tapping the map opens directions. */}
            <DirectionsButton
              section="visit_map"
              label="Open directions in Google Maps"
              aria-label="Open directions to Divyam Diagnostics in Google Maps"
              className="focus-ring absolute inset-0 z-10"
            >
              <span className="sr-only">Open directions to Divyam Diagnostics in Google Maps</span>
            </DirectionsButton>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-mist p-6 sm:p-8">
          <p className="font-display text-3xl font-semibold text-primary">Still deciding?</p>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Send us the test name or a photo of your prescription. We will reply with the price and
            the time.
          </p>
          <BookButton
            message={WHATSAPP_MESSAGES.general}
            section="final_cta"
            className="mt-6 w-full sm:w-auto"
          >
            Book on WhatsApp
          </BookButton>
          <ReplyLine />
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-brass bg-primary px-4 py-10 text-primary-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <ul className="space-y-2 text-[15px] leading-relaxed">
          <li>
            <strong className="font-display text-lg font-semibold">Divyam Diagnostics</strong>,
            earlier known as Divyam Janch Ghar
          </li>
          <li>{ADDRESS}</li>
          <li>
            WhatsApp {PHONE_DISPLAY} · Open {HOURS}
          </li>
          <li>
            Registered under the Clinical Establishment Act, Reg. No. BJR-10/2022 (provisional) ·
            GST registered
          </li>
          <li>Serving Ara since 3 December 1999</li>
        </ul>
        <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
          <a href="/contact" className="focus-ring underline underline-offset-4">
            Contact
          </a>
          <a href="/privacy" className="focus-ring underline underline-offset-4">
            Privacy policy
          </a>
        </nav>
      </div>
    </footer>
  );
}

/** Fixed to the bottom on phones once the visitor scrolls past the hero, never on top of it. */
export function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry ? !entry.isIntersecting : true),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-3 transition-transform md:hidden"
      style={{ transform: visible ? "translateY(0)" : "translateY(110%)" }}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="grid h-16 grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-2 py-2">
        <WhatsAppButton
          message={WHATSAPP_MESSAGES.general}
          section="mobile_bar"
          label="Book on WhatsApp"
          className="booking-button focus-ring px-2 whitespace-nowrap"
        >
          Book on WhatsApp
        </WhatsAppButton>
        <CallButton
          section="mobile_bar"
          label="Call"
          className="call-button focus-ring px-2 text-lg"
        >
          Call
        </CallButton>
      </div>
    </div>
  );
}
