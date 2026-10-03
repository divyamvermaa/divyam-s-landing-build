import {
  ChevronDown,
  Clock3,
  Landmark as LandmarkIcon,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/ContactButtons";
import {
  ADDRESS,
  HOURS,
  LANDMARK,
  MAPS_QUERY,
  PHONE_DISPLAY,
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { FAQ_ITEMS } from "@/data/faq";

export function StorySection() {
  return (
    <section id="story" className="scroll-section bg-background">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div className="max-w-3xl">
          <h2 className="section-heading">Ara ka apna lab, 1999 se</h2>
          <p className="mt-7 leading-relaxed">
            We started on 3rd December 1999. For more than 26 years, families across Ara have trusted us with their tests, and so have their doctors.
          </p>
          <p className="mt-4 leading-relaxed">
            You may know us as <strong>Divyam Janch Ghar</strong>. Same lab, same people, a new name: <strong>Divyam Diagnostics</strong>.
          </p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src="/images/logo-full.webp"
            alt="Divyam Diagnostics logo"
            width="480"
            height="474"
            loading="lazy"
            decoding="async"
            className="h-auto w-[220px]"
          />
          <div className="mt-6 flex size-24 items-center justify-center rounded-full border border-brass text-center font-display text-lg font-semibold leading-tight text-deep-brass">
            Since 1999
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="scroll-section bg-mist">
      <div className="section-shell">
        <h2 className="section-heading">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item rounded-md border border-border bg-surface">
              <summary className="focus-ring flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold text-primary">
                <span>{item.question}</span>
                <ChevronDown className="details-chevron size-5 shrink-0" aria-hidden="true" />
              </summary>
              <p className="border-t border-border px-5 py-5 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const VISIT_DETAILS = [
  { content: ADDRESS, icon: MapPin },
  { content: `Landmark: ${LANDMARK}`, icon: LandmarkIcon },
  { content: HOURS, icon: Clock3 },
] as const;

export function VisitSection() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`;

  return (
    <section id="contact" className="scroll-section bg-background">
      <div className="section-shell">
        <h2 className="section-heading">Visit us</h2>
        <div className="mt-9 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <div className="space-y-5">
              {VISIT_DETAILS.map(({ content, icon: Icon }) => (
                <div key={content} className="flex items-start gap-4">
                  <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
                  <p className="leading-relaxed">{content}</p>
                </div>
              ))}
              <div className="flex items-start gap-4">
                <MessageCircle className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
                <p className="leading-relaxed">
                  Phone and WhatsApp:{" "}
                  <CallButton
                    section="visit_us_number"
                    label={PHONE_DISPLAY}
                    className="focus-ring text-primary underline underline-offset-4"
                  >
                    {PHONE_DISPLAY}
                  </CallButton>
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DirectionsButton section="visit_us" label="Get directions" className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-5 font-semibold text-primary-foreground">
                Get directions
              </DirectionsButton>
              <CallButton section="visit_us" label="Call the lab" className="call-button focus-ring px-5">
                <Phone className="mr-2 size-5" aria-hidden="true" />
                Call the lab
              </CallButton>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg bg-mist lg:aspect-[16/10]">
            <iframe
              src={mapEmbedUrl}
              title="Map showing Divyam Diagnostics in Arrah"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClosingCtaSection() {
  return (
    <section id="book" className="scroll-section bg-mist">
      <div className="mx-auto max-w-[680px] px-4 py-16 text-center sm:px-6 sm:py-20 lg:py-24">
        <h2 className="section-heading">Need a blood test, without running everywhere in Ara?</h2>
        <p className="mt-6 leading-relaxed">Book on WhatsApp. We'll collect your sample, test it and get your report to you or your doctor.</p>
        <WhatsAppButton
          message={WHATSAPP_MESSAGES.general}
          section="closing_cta"
          label="Book on WhatsApp"
          className="booking-button focus-ring mt-8 px-7 text-lg"
        >
          Book on WhatsApp
        </WhatsAppButton>
      </div>
    </section>
  );
}