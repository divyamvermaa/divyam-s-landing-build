import { useRef, useState } from "react";
import { Camera, CheckCircle2, ChevronDown, ClipboardCheck, IndianRupee, Microscope, Stethoscope, type LucideIcon } from "lucide-react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { Button } from "@/components/ui/button";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { ALL_TEST_PRICES } from "@/data/prices";

export function ReportTimeSection() {
  return (
    <section id="report-time" className="scroll-section bg-background">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto h-px w-15 bg-brass" aria-hidden="true" />
        <h2 className="section-heading mt-7">“Kal aa jaiye, report mil jayegi.”</h2>
        <p className="mt-7 leading-relaxed">You've heard it before. Then it's tomorrow. Then it's the day after.</p>
        <p className="mt-4 leading-relaxed">Giving blood takes two minutes. Not knowing when your report will come is the hard part.</p>
        <p className="mt-4 font-semibold leading-relaxed text-primary">Here, you're told when your report will be ready before we take your sample.</p>
      </div>
    </section>
  );
}

const REASONS: Array<{ title: string; text: string; icon: LucideIcon }> = [
  { title: "Our own lab", text: "Routine tests are done on our own machines, in Ara.", icon: Microscope },
  { title: "The same hands since 1999", text: "Our senior technologist, Pramod Verma, has tested samples here since the day we opened.", icon: CheckCircle2 },
  { title: "Report to your doctor", text: "We deliver your report to your doctor, or you collect it at our counter.", icon: Stethoscope },
  { title: "One fair price", text: "The price on our list is the price you pay.", icon: IndianRupee },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">Why people in Ara choose us</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ title, text, icon: Icon }) => (
            <article key={title} className="rounded-md border border-border bg-surface p-6">
              <Icon className="size-8 text-primary" strokeWidth={1.8} aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl font-semibold text-primary">{title}</h3>
              <p className="mt-3 leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type StaffMember = {
  name: string;
  qualification: string;
  tenure: string;
  imageAlt: string;
  imageSrc?: string;
};

const STAFF: StaffMember[] = [
  {
    name: "Mr Pramod Verma",
    qualification: "DMLT (Diploma in Medical Laboratory Technology)",
    tenure: "With us since 1999",
    imageAlt: "Mr Pramod Verma, senior lab technologist at Divyam Diagnostics",
  },
  {
    name: "Mr Anjani Verma",
    qualification: "CMLT (Certificate in Medical Laboratory Technology)",
    tenure: "With us since 2018",
    imageAlt: "Mr Anjani Verma, lab technologist at Divyam Diagnostics",
  },
];

export function TeamSection() {
  return (
    <section id="team" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">The people who test your sample</h2>
        <div className="mx-auto mt-9 grid max-w-4xl gap-6 md:grid-cols-2">
          {STAFF.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-md border border-border bg-surface">
              <StaffImage {...(member.imageSrc ? { imageSrc: member.imageSrc } : {})} imageAlt={member.imageAlt} />
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-primary">{member.name}</h3>
                <p className="mt-3 leading-relaxed">{member.qualification}</p>
                <p className="mt-3 font-semibold text-deep-brass">{member.tenure}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-9 max-w-3xl text-center leading-relaxed">Reports reviewed and signed by <strong>Dr Juned Ahmad</strong>, MBBS, MD (Physician), Reg. No. 63614/2025.</p>
      </div>
    </section>
  );
}

function StaffImage({ imageSrc, imageAlt }: Pick<StaffMember, "imageSrc" | "imageAlt">) {
  if (imageSrc) {
    return <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" width="640" height="800" className="aspect-[4/5] w-full object-cover" />;
  }
  return (
    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 bg-mist text-primary">
      <Camera className="size-7" aria-hidden="true" />
      <span className="text-sm font-medium">[Photo]</span>
    </div>
  );
}

export function PricesSection() {
  const [expanded, setExpanded] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  const toggleExpanded = () => {
    if (expanded) {
      setExpanded(false);
      requestAnimationFrame(() => {
        const target = tableRef.current;
        if (!target) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      });
      return;
    }
    setExpanded(true);
  };

  return (
    <section id="prices" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">Jo daam likha, wahi daam.</h2>
        <p className="mt-4 text-lg">No fake MRP. No surprise charges at the counter.</p>
        <div ref={tableRef} className="mt-7 scroll-mt-28 overflow-hidden rounded-md border border-border bg-surface">
          <table className="w-full table-fixed border-collapse text-left text-base sm:text-lg">
            <caption className="sr-only">Test prices</caption>
            <thead className="bg-primary text-primary-foreground">
              <tr><th className="w-[72%] px-4 py-3 font-semibold sm:px-5">Test</th><th className="w-[28%] px-4 py-3 text-right font-semibold sm:px-5">Price</th></tr>
            </thead>
            <tbody id="all-test-price-rows">
              {ALL_TEST_PRICES.map((item, index) => (
                <tr key={item.test} hidden={!expanded && index >= 12} className={index % 2 === 1 ? "bg-mist" : "bg-surface"}>
                  <td className="break-words px-4 py-3 leading-snug sm:px-5">{item.test}</td>
                  <td className="px-4 py-3 text-right font-medium whitespace-nowrap tabular-nums sm:px-5">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button
          type="button"
          variant="outline"
          aria-expanded={expanded}
          aria-controls="all-test-price-rows"
          onClick={toggleExpanded}
          className="focus-ring mt-7 min-h-12 border-2 border-primary bg-surface px-5 text-base font-semibold text-primary"
        >
          {expanded ? "Show fewer tests" : "See all tests and prices"}
          <ChevronDown className={`size-5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
        </Button>
        <div className="mt-8 rounded-md border border-border border-l-[3px] border-l-brass bg-surface p-5">
          <p className="text-lg font-bold text-primary">Your test isn't on this list?</p>
          <p className="mt-3 leading-relaxed">Send us the test name or a photo of your doctor's prescription on WhatsApp. We'll tell you the price and when your report will be ready.</p>
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.notListed}
            section="prices_not_listed"
            label="Send your prescription on WhatsApp"
            className="booking-button focus-ring mt-5 px-6 text-base"
          >
            Send your prescription on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

const HOME_COLLECTION_DETAILS = [
  ["Area", "Anywhere in Ara"],
  ["Timing", "9 AM to 5 PM, every day"],
  ["Charge", "₹150 flat, plus the test price"],
  ["Payment", "In advance, by UPI or cash"],
] as const;

export function HomeCollectionSection() {
  return (
    <section id="home-collection" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">Blood test at home, anywhere in Ara</h2>
        <dl className="mt-8 overflow-hidden rounded-md border border-border bg-surface">
          {HOME_COLLECTION_DETAILS.map(([term, detail], index) => (
            <div key={term} className={`grid grid-cols-[minmax(6rem,0.35fr)_1fr] gap-4 px-4 py-4 sm:px-5 ${index % 2 === 1 ? "bg-mist" : "bg-surface"}`}>
              <dt className="font-semibold text-primary">{term}</dt><dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-10 font-display text-2xl font-semibold text-primary sm:text-3xl">Want a same-day report?</h3>
        <p className="mt-4 leading-relaxed">Book a morning slot, so your sample reaches our lab by 2 PM.</p>
        <p className="mt-3 leading-relaxed">For fasting tests, book the day before. Slots depend on availability.</p>
        <WhatsAppButton
          message={WHATSAPP_MESSAGES.homeCollection}
          section="home_collection"
          label="Book home collection"
          className="booking-button focus-ring mt-7 px-6 text-lg"
        >
          Book home collection
        </WhatsAppButton>
      </div>
    </section>
  );
}

const CERTIFICATES = [
  "Registered under the Clinical Establishment Act, Provisional Reg. No. BJR-10/2022",
  "Udyam (MSME): UDYAM-BR-08-0045828",
  "GST: 10ADUPV7737Q1ZG",
];

export function CertificatesSection() {
  return (
    <section id="certificates" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">Our certificates</h2>
        <ul className="mt-8 space-y-4">
          {CERTIFICATES.map((certificate) => (
            <li key={certificate} className="flex items-start gap-4 rounded-md border border-border bg-surface p-5 leading-relaxed">
              <ClipboardCheck className="mt-0.5 size-7 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
              <span>{certificate}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}