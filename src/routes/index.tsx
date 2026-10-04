import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Check, ClipboardCheck, FlaskConical, ShieldCheck } from "lucide-react";

import { CallButton, WhatsAppButton } from "@/components/ContactButtons";
import {
  ConcernsSection,
  FindTestSection,
  HowItWorksSection,
  PackagesSection,
} from "@/components/LandingSections";
import {
  CertificatesSection,
  HomeCollectionSection,
  PricesSection,
  ReportTimeSection,
  TeamSection,
  WhyUsSection,
} from "@/components/LandingSectionsTwo";
import {
  ClosingCtaSection,
  FaqSection,
  StorySection,
  VisitSection,
} from "@/components/LandingSectionsThree";
import {
  ADDRESS,
  BRAND,
  GOOGLE_SITE_VERIFICATION,
  HOURS,
  MAPS_QUERY,
  PHONE_DISPLAY,
  SITE_URL,
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { FAQ_ITEMS } from "@/data/faq";

const pageTitle = "Divyam Diagnostics | Pathology Lab & Blood Tests in Ara (Arrah)";
const pageDescription =
  "Pathology tests and health checkups in Ara (Arrah), from our own lab since 1999.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/images/logo-full.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: `${SITE_URL}/images/logo-full.webp` },
      ...(GOOGLE_SITE_VERIFICATION
        ? [{ name: "google-site-verification", content: GOOGLE_SITE_VERIFICATION }]
        : []),
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      {
        rel: "preload",
        href: "/images/lab-hero-1280.webp",
        as: "image",
        type: "image/webp",
        imageSrcSet:
          "/images/lab-hero-640.webp 640w, /images/lab-hero-1280.webp 1280w",
        imageSizes: "(min-width: 1024px) 46vw, 100vw",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "MedicalBusiness", "DiagnosticLab"],
          name: BRAND,
          alternateName: ["Divyam Path Labs", "Divyam Janch Ghar"],
          url: SITE_URL,
          logo: `${SITE_URL}/images/logo-full.webp`,
          telephone: "+91-8873758053",
          foundingDate: "1999-12-03",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "3, Mahavir Tola Rd, near Montessori school, Begampur, Maharaja Hata, Nawada",
            addressLocality: "Arrah",
            addressRegion: "Bihar",
            postalCode: "802302",
            addressCountry: "IN",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "09:00",
              closes: "17:00",
            },
          ],
          hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`,
          areaServed: "Ara (Arrah), Bihar",
          paymentAccepted: "UPI, Cash",
          currenciesAccepted: "INR",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="site-header sticky top-0 z-40 border-b border-brass bg-background">
        <div className="mx-auto flex h-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="focus-ring flex shrink-0 items-center gap-3" aria-label="Divyam Diagnostics">
            <span className="flex flex-col items-start sm:flex-row sm:items-center sm:gap-3">
              <img
                src="/images/logo-horizontal.webp"
                alt="Divyam Diagnostics"
                width="410"
                height="112"
                decoding="async"
                className="h-8 w-auto sm:h-11 lg:h-[52px]"
              />
              <span className="mt-0.5 border-brass/60 sm:mt-0 sm:border-l sm:pl-3">
                <span className="block text-[13px] leading-tight font-semibold text-primary sm:text-sm">#SahiReport, Time Par</span>
                <span className="block text-xs leading-tight font-semibold text-deep-brass">Since 1999</span>
              </span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <a className="nav-link focus-ring" href="#tests">Tests</a>
            <a className="nav-link focus-ring" href="#packages">Packages</a>
            <a className="nav-link focus-ring" href="#home-collection">Home Collection</a>
            <a className="nav-link focus-ring" href="#contact">Contact</a>
          </nav>

          <WhatsAppButton
            message={WHATSAPP_MESSAGES.general}
            section="header"
            label="Book on WhatsApp"
            className="booking-button focus-ring ml-auto shrink-0 px-2 text-sm sm:px-5 lg:ml-4 lg:text-base"
          >
            Book on WhatsApp
          </WhatsAppButton>
        </div>
      </header>

      <main>
        <section id="top" className="scroll-section relative isolate overflow-hidden">
          <img
            src="/images/lab-hero-1280.webp"
            srcSet="/images/lab-hero-640.webp 640w, /images/lab-hero-1280.webp 1280w"
            sizes="100vw"
            alt="Hands adjusting a microscope in a pathology lab in Ara"
            width="1280"
            height="853"
            fetchPriority="high"
            decoding="async"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-right"
          />
          <div className="hero-overlay pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
          <div className="relative z-20 mx-auto flex max-w-7xl items-center px-4 py-12 sm:px-6 sm:py-16 lg:min-h-[560px] lg:px-8 lg:py-20">
            <div className="max-w-[640px]">
              <p className="mb-5 text-base font-semibold text-primary sm:text-lg">
                Home sample collection anywhere in Ara · ₹150 flat
              </p>
              <h1 className="font-display text-[2.5rem] leading-[1.08] font-bold text-primary sm:text-5xl lg:text-[3.5rem]">
                Get your blood test done without leaving home. Accurate report, on time.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground sm:text-xl">
                Pathology tests and health checkups in Ara (Arrah), from our own lab since 1999.
              </p>
              <ul className="mt-7 space-y-3" aria-label="Available tests">
                {[
                  "Sugar and diabetes tests",
                  "Fever tests: dengue, malaria, typhoid",
                  "Full body checkups",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg leading-relaxed">
                    <Check className="mt-1 size-5 shrink-0 text-primary" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <WhatsAppButton
                message={WHATSAPP_MESSAGES.general}
                section="hero"
                label="Book Your Test Now"
                className="booking-button focus-ring mt-8 w-full px-6 text-lg sm:w-auto"
              >
                Book Your Test Now
              </WhatsAppButton>
            </div>
          </div>
        </section>

        <section className="bg-mist" aria-label="Trust information">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="grid gap-3 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2 sm:gap-0 lg:grid-cols-4">
            <TrustItem icon={CalendarDays}>Serving Ara since 1999</TrustItem>
            <TrustItem icon={ShieldCheck}>
              Registered under the Clinical Establishment Act, Provisional Reg. No. BJR-10/2022
            </TrustItem>
            <TrustItem icon={ClipboardCheck}>
              Every report checked by our technologist Pramod Verma (DMLT), then reviewed and signed by Dr Juned Ahmad, MBBS, MD (Physician), Reg. No. 63614/2025
            </TrustItem>
            <TrustItem icon={FlaskConical}>Specialised tests via NABL-accredited partner labs</TrustItem>
            </div>
          </div>
        </section>

        <FindTestSection />
        <PackagesSection />
        <HowItWorksSection />
        <ConcernsSection />
        <ReportTimeSection />
        <WhyUsSection />
        <TeamSection />
        <PricesSection />
        <HomeCollectionSection />
        <CertificatesSection />
        <StorySection />
        <FaqSection />
        <VisitSection />
        <ClosingCtaSection />
      </main>

      <footer className="border-t border-brass bg-primary px-4 py-10 text-center text-base text-primary-foreground sm:px-6">
        <div className="mx-auto max-w-5xl space-y-3">
          <p><strong className="font-display text-xl">Divyam Diagnostics</strong> (formerly Divyam Janch Ghar)</p>
          <p className="text-sm">#SahiReport, Time Par · Since 1999</p>
          <p className="text-sm leading-relaxed">
            {ADDRESS} ·{" "}
            <CallButton section="footer" label={PHONE_DISPLAY} className="focus-ring underline underline-offset-4">
              {PHONE_DISPLAY}
            </CallButton>{" "}
            · {HOURS}
          </p>
          <p className="text-sm leading-relaxed">Registered under the Clinical Establishment Act, Provisional Reg. No. BJR-10/2022</p>
          <p className="text-sm">Payments accepted: UPI, cash</p>
          <nav className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm" aria-label="Footer navigation">
            <a className="focus-ring underline underline-offset-4" href="#tests">Tests</a>
            <span aria-hidden="true">·</span>
            <a className="focus-ring underline underline-offset-4" href="#packages">Packages</a>
            <span aria-hidden="true">·</span>
            <a className="focus-ring underline underline-offset-4" href="#home-collection">Home Collection</a>
            <span aria-hidden="true">·</span>
            <a className="focus-ring underline underline-offset-4" href="#contact">Contact</a>
          </nav>
          <p className="pt-2 text-sm">© 1999 to 2026 Divyam Diagnostics</p>
        </div>
      </footer>

      <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface px-3 md:hidden">
        <div className="grid h-16 grid-cols-2 gap-2 py-2">
          <CallButton
            section="mobile_bar"
            label={`Call ${PHONE_DISPLAY}`}
            className="call-button focus-ring px-2 text-base"
          >
            Call {PHONE_DISPLAY}
          </CallButton>
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.general}
            section="mobile_bar"
            label="Book on WhatsApp"
            className="booking-button focus-ring px-2 text-base"
          >
            Book on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </div>
  );
}

type TrustItemProps = {
  icon: typeof CalendarDays;
  children: string;
};

function TrustItem({ icon: Icon, children }: TrustItemProps) {
  return (
    <div className="flex gap-3 sm:border-r sm:border-primary/15 sm:px-5 sm:py-1 sm:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:last:border-r-0 first:pl-0 last:pr-0">
      <Icon className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
      <p className="text-base leading-6 text-foreground">{children}</p>
    </div>
  );
}
