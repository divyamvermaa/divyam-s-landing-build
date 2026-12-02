import { useEffect, useId, useState } from "react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { BookButton, ReplyLine } from "@/components/landing/shared";
import { WHATSAPP_MESSAGES } from "@/config/site";

/** Section 1. Logo on the left, one booking button on the right, nothing else. */
export function SiteHeader({ logoHref = "#top" }: { logoHref?: string }) {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-white/10 bg-deep">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href={logoHref}
          className="focus-ring flex min-w-0 items-center gap-3"
          aria-label={
            logoHref === "#top" ? "Divyam Diagnostics, back to top" : "Divyam Diagnostics home page"
          }
        >
          <span className="flex flex-col items-start">
            <span className="rounded-lg bg-white px-2 py-1">
              <img
                src="/images/logo-horizontal.webp"
                alt="Divyam Diagnostics"
                width="410"
                height="112"
                decoding="async"
                className="h-7 w-auto md:h-9"
              />
            </span>
            <span className="mt-1 text-[11px] leading-tight font-medium text-on-deep-soft md:text-xs">
              earlier known as Divyam Janch Ghar
            </span>
          </span>
        </a>

        <WhatsAppButton
          message={WHATSAPP_MESSAGES.general}
          section="header"
          label="Book Your Test Now"
          className="booking-button focus-ring shrink-0 !min-h-11 px-4 !text-base sm:px-6"
        >
          <span className="sm:hidden">Book now</span>
          <span className="hidden sm:inline">Book Your Test Now</span>
        </WhatsAppButton>
      </div>
    </header>
  );
}

/** Section 2. Copy approved 3 Dec 2026. Deep teal band; the button stands out at 6.69:1. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="scroll-section bg-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16 lg:px-10 lg:pt-16 lg:pb-20">
        <div>
          <p className="text-[15px] leading-snug text-on-deep-soft">
            <span className="font-semibold text-white">Ara's own pathology lab since 1999</span> ·
            Reg. No. BJR-10/2022
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-[2.75rem] leading-[1.03] font-medium tracking-[-0.025em] text-balance sm:text-6xl lg:text-[4.4rem]"
          >
            Feeling fine isn't the same as being <em className="text-mint">fine.</em>
          </h1>
          <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-on-deep-soft sm:text-xl">
            Diabetes, kidney and cholesterol problems stay silent for years, until something goes
            wrong. One blood test tells you what your body is hiding, right here in Ara.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <BookButton
              message={WHATSAPP_MESSAGES.general}
              section="hero"
              className="w-full px-8 sm:w-auto"
            >
              Book Your Test Now
            </BookButton>
            <a
              href="#home-collection"
              className="focus-ring text-base font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Your parents are in Ara and you're not? Book for them from anywhere →
            </a>
          </div>
          <ReplyLine className="text-on-deep-soft" />
          <div className="mt-7 flex items-center gap-3">
            <img
              src="/images/divyam.webp"
              alt="Divyam Verma"
              width={56}
              height={56}
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full bg-[#cfe3e8] object-cover object-top"
            />
            <p className="text-[15px] leading-snug text-on-deep-soft">
              <span className="font-semibold text-white">I'm Divyam.</span> When you message us,
              you're messaging me.
            </p>
          </div>
        </div>

        <ReportTracker />
      </div>
    </section>
  );
}

type Step = { title: string; detail: string; time: string };

// An example route per tab. Times are illustrative and labelled as an example on screen.
const ROUTES: { tab: string; steps: Step[] }[] = [
  {
    tab: "Walk in",
    steps: [
      { title: "Sample given", detail: "At the lab, Mahavir Tola", time: "9:30 AM" },
      { title: "Tested in our own lab", detail: "Same building, not sent out", time: "10:15 AM" },
      { title: "Checked twice", detail: "Technologist, then pathologist", time: "12:40 PM" },
      {
        title: "Report on your WhatsApp",
        detail: "Sent to the number that booked",
        time: "Same day",
      },
    ],
  },
  {
    tab: "Home collection",
    steps: [
      { title: "Booked on WhatsApp", detail: "Paid in full by UPI", time: "8:10 AM" },
      { title: "Sample taken at home", detail: "Anywhere in Ara", time: "9:00 AM" },
      {
        title: "Tested in our own lab",
        detail: "Checked by technologist and pathologist",
        time: "11:30 AM",
      },
      {
        title: "Report on your WhatsApp",
        detail: "Sent to the number that booked",
        time: "Same day",
      },
    ],
  },
  {
    tab: "Parents in Ara",
    steps: [
      { title: "You book from your city", detail: "On WhatsApp, paid by UPI", time: "8:10 AM" },
      {
        title: "Sample taken at their home",
        detail: "No money asked at the door",
        time: "9:00 AM",
      },
      {
        title: "Tested in our own lab",
        detail: "Checked by technologist and pathologist",
        time: "11:30 AM",
      },
      {
        title: "Report on your WhatsApp",
        detail: "And to their doctor if you want",
        time: "Same day",
      },
    ],
  },
];

/**
 * "Your report, today". The steps light one after another and the tabs switch the route.
 * Prerendered fully lit; under reduced motion it stays fully lit.
 */
function ReportTracker() {
  const baseId = useId();
  const [route, setRoute] = useState(0);
  const [lit, setLit] = useState(4);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLit(0);
    let step = 0;
    const timer = window.setInterval(() => {
      step = step >= 5 ? 0 : step + 1;
      setLit(Math.min(step, 4));
    }, 1100);
    return () => window.clearInterval(timer);
  }, [route]);

  const steps = ROUTES[route]?.steps ?? [];

  return (
    <div className="w-full rounded-3xl border border-white/10 bg-deep-2 p-6 sm:p-7 lg:justify-self-end">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-2xl font-medium">Your report, today</p>
        <p className="text-sm text-on-deep-soft">Example</p>
      </div>

      <div
        role="tablist"
        aria-label="How you give the sample"
        className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-white/5 p-1"
      >
        {ROUTES.map((item, index) => (
          <button
            key={item.tab}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-selected={route === index}
            aria-controls={`${baseId}-panel`}
            onClick={() => setRoute(index)}
            className={
              route === index
                ? "focus-ring min-h-11 rounded-full bg-white px-2 text-[13px] font-semibold text-deep sm:text-sm"
                : "focus-ring min-h-11 rounded-full px-2 text-[13px] text-on-deep-soft hover:text-white sm:text-sm"
            }
          >
            {item.tab}
          </button>
        ))}
      </div>

      <ol
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${route}`}
        className="mt-4"
      >
        {steps.map((step, index) => (
          <li key={step.title} className="tracker-step" data-done={index < lit}>
            <span className="tracker-dot" aria-hidden="true" />
            <span className="tracker-text">
              <span className="block text-base font-semibold">{step.title}</span>
              <span className="block text-sm text-on-deep-soft">{step.detail}</span>
            </span>
            <span className="tracker-text text-sm text-on-deep-soft tabular-nums">{step.time}</span>
          </li>
        ))}
      </ol>
      <div className="tracker-bar mt-3" aria-hidden="true">
        <i style={{ width: `${(lit / 4) * 100}%` }} />
      </div>
      <p className="mt-4 text-[13px] leading-snug text-on-deep-soft">
        Example times for routine tests like sugar, liver and kidney. Some tests take longer, and we
        tell you the time before we take your sample.
      </p>
    </div>
  );
}
