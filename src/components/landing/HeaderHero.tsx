import { Check } from "lucide-react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { BookButton, ReplyLine } from "@/components/landing/shared";
import { HOURS, WHATSAPP_MESSAGES } from "@/config/site";

/** Section 1. Logo on the left, one booking button on the right, nothing else. */
export function SiteHeader({ logoHref = "#top" }: { logoHref?: string }) {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-brass bg-background">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href={logoHref}
          className="focus-ring flex min-w-0 items-center gap-4"
          aria-label={
            logoHref === "#top" ? "Divyam Diagnostics, back to top" : "Divyam Diagnostics home page"
          }
        >
          <span className="flex flex-col items-start">
            <img
              src="/images/logo-horizontal.webp"
              alt="Divyam Diagnostics"
              width="410"
              height="112"
              decoding="async"
              className="h-8 w-auto md:h-11"
            />
            <span className="mt-0.5 text-xs leading-tight font-medium text-primary md:text-[13px]">
              earlier known as Divyam Janch Ghar
            </span>
          </span>
          <span className="hidden border-l border-brass/60 pl-4 text-[19px] font-bold text-deep-brass md:inline">
            Since 1999
          </span>
        </a>

        <WhatsAppButton
          message={WHATSAPP_MESSAGES.general}
          section="header"
          label="Book Your Test Now"
          className="booking-button focus-ring shrink-0 rounded-full px-4 sm:px-6"
        >
          <span className="sm:hidden">Book now</span>
          <span className="hidden sm:inline">Book Your Test Now</span>
        </WhatsAppButton>
      </div>
    </header>
  );
}

const POINTERS = [
  "Over 200 tests, from a simple sugar test to the specialised ones",
  "Too unwell to come in? We take the sample at home, anywhere in Ara",
  "Tested here in Ara, so your report is back the same day*",
];

// Hero photo. The owner's own photo replaces this when it arrives (see README).
const HERO_PHOTO = {
  src: "/images/lab-hero-1280.webp",
  srcSet: "/images/lab-hero-640.webp 640w, /images/lab-hero-1280.webp 1280w",
  alt: "Hands adjusting a microscope in a pathology lab in Ara",
  width: 1280,
  height: 853,
};

/** Section 2. Copy locked 24 Oct. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="scroll-section bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <p className="text-base font-semibold text-primary sm:text-lg">
            Open {HOURS} · Message us on WhatsApp any time
          </p>
          <h1
            id="hero-heading"
            className="mt-4 font-display text-[2.4rem] leading-[1.1] font-semibold text-primary sm:text-5xl lg:text-[3.4rem]"
          >
            Feeling fine isn't the same as being fine.
          </h1>
          <p className="mt-5 text-lg leading-relaxed sm:text-xl">
            Find out what your blood is telling you, right here in Ara.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTERS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg leading-relaxed">
                <Check
                  className="mt-1 size-5 shrink-0 text-primary"
                  strokeWidth={2.75}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <BookButton
            message={WHATSAPP_MESSAGES.general}
            section="hero"
            className="mt-8 w-full sm:w-auto"
          >
            Book Your Test Now
          </BookButton>
          <p className="mt-4 text-base">
            <a
              href="#home-collection"
              className="focus-ring font-semibold text-primary underline underline-offset-4"
            >
              Booking for parents from outside Ara? See how →
            </a>
          </p>
          <div className="mt-5 flex items-center gap-3">
            <img
              src="/images/divyam.webp"
              alt="Divyam Verma"
              width={64}
              height={64}
              loading="lazy"
              className="h-14 w-14 shrink-0 rounded-full bg-mist object-cover object-top sm:h-16 sm:w-16"
            />
            <p className="text-[15px] leading-snug">
              <span className="font-semibold text-foreground">I'm Divyam.</span> When you message
              us, you're messaging me.
            </p>
          </div>
          <ReplyLine />
          <p className="mt-4 text-sm leading-snug text-foreground">
            *Report time depends on the test. We'll tell you before we take your sample.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-mist">
          <img
            src={HERO_PHOTO.src}
            srcSet={HERO_PHOTO.srcSet}
            sizes="(min-width: 1024px) 46vw, 100vw"
            alt={HERO_PHOTO.alt}
            width={HERO_PHOTO.width}
            height={HERO_PHOTO.height}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
