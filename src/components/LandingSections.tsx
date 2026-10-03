import { useState, type ComponentType } from "react";
import {
  Activity,
  Bean,
  Camera,
  Droplet,
  HeartPulse,
  Shield,
  Stethoscope,
  Sun,
  Thermometer,
  Venus,
} from "lucide-react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { FULL_BODY_PACKAGES, SAME_DAY_PACKAGES, type HealthPackage } from "@/data/packages";
import { TEST_DEPARTMENTS, type TestLocation } from "@/data/tests";

const locationLabels: Record<TestLocation, string> = {
  own: "Tested in our own lab in Ara",
  partner: "Tested at our NABL-accredited partner labs",
};

export function FindTestSection() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredDepartments = TEST_DEPARTMENTS.map((department) => ({
    ...department,
    tests: normalizedQuery
      ? department.tests.filter((test) => test.name.toLocaleLowerCase().includes(normalizedQuery))
      : department.tests,
  })).filter((department) => department.tests.length > 0);

  return (
    <section id="tests" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">Find your test</h2>
        <label htmlFor="test-search" className="sr-only">Search tests</label>
        <input
          id="test-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a test, e.g. CBC, sugar, thyroid"
          className="focus-ring mt-8 min-h-14 w-full rounded-md border border-border bg-surface px-4 text-base text-foreground placeholder:text-foreground/65 sm:text-lg"
        />

        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-relaxed sm:text-base">
          <span className="inline-flex items-center gap-2">
            <TestMarker location="own" /> Tested in our own lab in Ara
          </span>
          <span className="inline-flex items-center gap-2">
            <TestMarker location="partner" /> Tested at our NABL-accredited partner labs
          </span>
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredDepartments.map((department) => (
            <div key={department.name} className="border-b border-border pb-5">
              <h3 className="font-semibold text-primary">{department.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {department.tests.map((test) => (
                  <li key={test.name} className="inline-flex min-h-10 items-center gap-2 rounded-md bg-mist px-3 py-2 text-base leading-snug">
                    <TestMarker location={test.location} />
                    <span>{test.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="text-lg leading-relaxed">Can't find your test? Message us. If we don't run it here, we'll arrange it.</p>
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.testEnquiry}
            section="find_test"
            label="Ask about a test on WhatsApp"
            className="booking-button focus-ring mt-5 px-6 text-base sm:text-lg"
          >
            Ask about a test on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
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
        <p className="mt-4 text-lg">Real prices. Every test listed. No fake MRP.</p>

        <PackageGroup
          title="Same-day packages"
          description="Tested in our own lab. Report the same day if your sample reaches us by 2 PM."
          packages={SAME_DAY_PACKAGES}
          gridClassName="lg:grid-cols-4"
        />
        <PackageGroup
          title="Full body packages"
          description="Routine tests the same day. Specialised tests in 3 to 5 days."
          packages={FULL_BODY_PACKAGES}
          gridClassName="lg:grid-cols-3"
        />

        <div className="mt-10 rounded-md border border-border bg-mist p-5 sm:p-6">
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
      <div className={`mt-6 grid gap-5 md:grid-cols-2 ${gridClassName}`}>
        {packages.map((item) => (
          <article key={item.name} className="flex h-full flex-col rounded-md border border-border bg-surface p-5 sm:p-6">
            <h4 className="font-display text-2xl font-semibold text-primary">{item.name}</h4>
            <p className="mt-5 leading-relaxed"><strong>For:</strong> {item.forWhom}</p>
            <p className="mt-3 leading-relaxed"><strong>Includes:</strong> {item.includes}</p>
            <p className="mt-6 font-display text-3xl font-bold text-primary">{item.price}</p>
            <span className="mt-4 w-fit rounded-md bg-mist px-3 py-2 text-sm font-semibold text-primary">Home collection available</span>
            <WhatsAppButton
              message={WHATSAPP_MESSAGES.package(item.name)}
              section="packages"
              label={item.name}
              className="booking-button focus-ring mt-6 w-full px-5 text-base"
            >
              Book this package
            </WhatsAppButton>
          </article>
        ))}
      </div>
    </div>
  );
}

type HowStep = {
  number: number;
  title: string;
  description: string;
  imageAlt: string;
  imageSrc?: string;
};

const HOW_STEPS: HowStep[] = [
  {
    number: 1,
    title: "Message us",
    description: "Send your test name or a photo of your prescription on WhatsApp. We'll confirm the price and when your report will be ready.",
    imageAlt: "Sending a test request to Divyam Diagnostics on WhatsApp",
  },
  {
    number: 2,
    title: "Give your sample",
    description: "Walk into our lab, or book home collection and a trained collector comes to you.",
    imageAlt: "Sample collector at a patient's door in Ara",
  },
  {
    number: 3,
    title: "Get your report",
    description: "Collect it at our counter, or we'll deliver it to your doctor.",
    imageAlt: "Report handed over at the Divyam Diagnostics counter",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">How it works</h2>
        <ol className="mt-9 grid gap-8 lg:grid-cols-3">
          {HOW_STEPS.map((step) => (
            <li key={step.number}>
              <StepImage imageSrc={step.imageSrc} imageAlt={step.imageAlt} />
              <div className="mt-5 flex items-start gap-4">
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

function StepImage({ imageSrc, imageAlt }: Pick<HowStep, "imageSrc" | "imageAlt">) {
  if (imageSrc) {
    return <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" width="640" height="480" className="aspect-[4/3] w-full rounded-md object-cover" />;
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-md bg-mist text-primary">
      <Camera className="size-7" aria-hidden="true" />
      <span className="text-sm font-medium">[Photo]</span>
    </div>
  );
}

type Concern = {
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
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
  return (
    <section id="concerns" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">What's bothering you?</h2>
        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CONCERNS.map(({ label, icon: Icon }) => (
            <WhatsAppButton
              key={label}
              message={WHATSAPP_MESSAGES.concern(label.toLocaleLowerCase())}
              section="concerns"
              label={label}
              className="focus-ring flex min-h-22 flex-col items-center justify-center gap-2 rounded-md border border-border bg-surface p-3 text-center font-semibold text-primary"
            >
              <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </WhatsAppButton>
          ))}
        </div>
      </div>
    </section>
  );
}