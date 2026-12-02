import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

import { DirectionsButton, WhatsAppButton } from "@/components/ContactButtons";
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
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { FAQ_GROUPS } from "@/data/faq";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";

// Photographed documents, supplied 3 Dec 2026. Each opens full size so the numbers can be read.
const CERTIFICATE_PHOTOS = [
  {
    src: "/images/certificates/clinical-establishment-registration.webp",
    title: "Clinical Establishment Act registration",
    detail: "Reg. No. BJR-10/2022, provisional",
    width: 1000,
    height: 1415,
  },
  {
    src: "/images/certificates/gst-registration.webp",
    title: "GST registration",
    detail: "Registered under the legal name Divyam Janch Ghar",
    width: 1000,
    height: 1415,
  },
];

const OTHER_AUTHORISATIONS = [
  "Biomedical waste disposal authorisation",
  "Pollution control authorisation",
  "Fire safety certificate",
];

/** Section 9. Heritage next to the documents that prove it. No NABL logo, ever. */
export function HeritageSection() {
  return (
    <section id="since-1999" aria-labelledby="heritage-heading" className="scroll-section bg-mist">
      <div className="section-shell">
        <Eyebrow>The papers</Eyebrow>
        <SectionHeading id="heritage-heading">
          In Ara since 1999. <em className="text-primary">Registered, and here to see.</em>
        </SectionHeading>
        <SectionSub>
          The lab opened on 3 December 1999 and has been run by the same family since. Tap any
          certificate to read it in full.
        </SectionSub>

        <ul className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
          {CERTIFICATE_PHOTOS.map((certificate) => (
            <li key={certificate.src}>
              <a
                href={certificate.src}
                target="_blank"
                rel="noopener"
                className="focus-ring group block overflow-hidden rounded-2xl border border-border bg-surface transition-transform hover:-translate-y-0.5"
              >
                <span className="block aspect-[4/5] overflow-hidden bg-white">
                  <img
                    src={certificate.src}
                    alt={`${certificate.title} certificate`}
                    width={certificate.width}
                    height={certificate.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span className="block border-t border-border p-4">
                  <span className="block font-semibold leading-snug">{certificate.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-muted-foreground">
                    {certificate.detail}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-relaxed text-foreground sm:text-xl">
          Also held: {OTHER_AUTHORISATIONS.join(" · ")}.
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
                <dd className="text-base leading-relaxed">{value}</dd>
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

        <div className="mt-14 flex flex-col items-center rounded-3xl bg-deep px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <p className="font-display text-4xl font-medium sm:text-5xl">
            Still <em className="text-mint">deciding?</em>
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-deep-soft">
            Send us the test name or a photo of your prescription. We will reply with the price and
            the time.
          </p>
          <BookButton
            message={WHATSAPP_MESSAGES.general}
            section="final_cta"
            className="mt-8 w-full !min-h-16 px-12 !text-xl sm:w-auto"
          >
            Book on WhatsApp
          </BookButton>
          <ReplyLine className="text-on-deep-soft" />
        </div>
      </div>
    </section>
  );
}

/** Thin footer: Contact and Privacy only. Email lives on /contact; no phone on the site. */
export function SiteFooter() {
  return (
    <footer className="bg-deep px-4 py-4 text-[14px] text-on-deep-soft sm:px-6">
      <nav
        aria-label="Footer"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2"
      >
        <a href="/contact" className="focus-ring underline underline-offset-4 hover:text-white">
          Contact
        </a>
        <a href="/privacy" className="focus-ring underline underline-offset-4 hover:text-white">
          Privacy policy
        </a>
      </nav>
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
      <div className="grid h-16 py-2">
        <WhatsAppButton
          message={WHATSAPP_MESSAGES.general}
          section="mobile_bar"
          label="Book on WhatsApp"
          className="booking-button focus-ring px-2 whitespace-nowrap"
        >
          Book on WhatsApp
        </WhatsAppButton>
      </div>
    </div>
  );
}
