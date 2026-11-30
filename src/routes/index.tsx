import { createFileRoute } from "@tanstack/react-router";

import {
  FaqSection,
  HeritageSection,
  MobileStickyBar,
  SiteFooter,
  VisitSection,
} from "@/components/landing/ClosingSections";
import { Hero, SiteHeader } from "@/components/landing/HeaderHero";
import { PricesSection } from "@/components/landing/PricesSection";
import {
  HomeCollectionSection,
  PackagesSection,
  PeopleSection,
  ReviewsSlot,
} from "@/components/landing/ServiceSections";
import {
  AuthorityStrip,
  QuickActions,
  ReportTodaySection,
} from "@/components/landing/TrustSections";
import { BRAND, GOOGLE_SITE_VERIFICATION, MAPS_QUERY, SITE_URL } from "@/config/site";
import { faqStructuredData } from "@/data/faq";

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
        imageSrcSet: "/images/lab-hero-640.webp 640w, /images/lab-hero-1280.webp 1280w",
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
            streetAddress: "Ramna Maidan, 3 Mahavir Tola, in front of Montessori School",
            addressLocality: "Ara",
            addressRegion: "Bihar",
            postalCode: "802301",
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
              opens: "07:00",
              closes: "19:00",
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
        children: JSON.stringify(faqStructuredData()),
      },
    ],
  }),
  component: Index,
});

// The 12 sections of the copy doc, in order (3b sits under the authority strip).
function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <AuthorityStrip />
        <QuickActions />
        <ReportTodaySection />
        <PricesSection />
        <HomeCollectionSection />
        <PackagesSection />
        <PeopleSection />
        <ReviewsSlot />
        <HeritageSection />
        <FaqSection />
        <VisitSection />
      </main>
      <SiteFooter />
      <MobileStickyBar />
    </div>
  );
}
