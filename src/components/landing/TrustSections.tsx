import {
  CalendarDays,
  Camera,
  FileQuestion,
  FlaskConical,
  GraduationCap,
  Package,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { Eyebrow, SectionHeading, SectionSub } from "@/components/landing/shared";
import { WHATSAPP_MESSAGES } from "@/config/site";

type AuthorityBox = { icon: LucideIcon; label: string; detail: string };

// Order matters: left row 1, right row 1, left row 2, right row 2.
const AUTHORITY_BOXES: AuthorityBox[] = [
  {
    icon: ShieldCheck,
    label: "Registered lab",
    detail: "Clinical Establishment Act, Reg. No. BJR-10/2022 (provisional)",
  },
  {
    icon: FlaskConical,
    label: "NABL-accredited partner labs",
    detail: "For advanced tests like biopsies and genetic testing",
  },
  {
    icon: CalendarDays,
    label: "Serving Ara since 1999",
    detail: "Same family, same lab, since 3 December 1999",
  },
  {
    icon: GraduationCap,
    label: "Trained professionals",
    detail: "DMLT and CMLT technologists, and a MBBS doctor reviews every report",
  },
];

/** Section 3. Four equal boxes, 2 × 2 on tablet and desktop, one column on phones. */
export function AuthorityStrip() {
  return (
    <section aria-label="Why you can trust the lab" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <ul className="authority-grid">
          {AUTHORITY_BOXES.map(({ icon: Icon, label, detail }) => (
            <li key={label} className="authority-cell">
              <Icon className="authority-icon text-primary" strokeWidth={1.9} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[17px] leading-[26px] font-semibold text-primary">{label}</p>
                <p className="mt-1 text-[15px] leading-snug text-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type QuickAction = {
  icon: LucideIcon;
  label: string;
  line: string;
} & ({ message: string; href?: never } | { href: string; message?: never });

const QUICK_ACTIONS: QuickAction[] = [
  {
    icon: Camera,
    label: "Send your prescription",
    line: "Send us a photo. We reply with the price.",
    message: WHATSAPP_MESSAGES.prescription,
  },
  {
    icon: FileQuestion,
    label: "Ask for your report",
    line: "Already gave a sample? Ask for it here.",
    message: WHATSAPP_MESSAGES.report,
  },
  {
    icon: Package,
    label: "See packages",
    line: "Full body, fever, diabetes and more",
    href: "#packages",
  },
];

/** Section 3b. Quieter than the hero button: outlined, not filled. No prices. */
export function QuickActions() {
  return (
    <section aria-label="Quick actions" className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            const body = (
              <>
                <Icon className="size-7 text-primary" strokeWidth={1.8} aria-hidden="true" />
                <span className="mt-3 block text-lg font-semibold text-primary">
                  {action.label}
                </span>
                <span className="mt-1 block text-base leading-snug text-foreground">
                  {action.line}
                </span>
              </>
            );
            const className =
              "focus-ring block h-full rounded-xl border-2 border-primary/70 bg-mist p-5 transition-colors hover:border-primary";
            return (
              <li key={action.label}>
                {action.message ? (
                  <WhatsAppButton
                    message={action.message}
                    section="quick_actions"
                    label={action.label}
                    className={className}
                  >
                    {body}
                  </WhatsAppButton>
                ) : (
                  <a href={action.href} className={className}>
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

type Lane = { name: string; steps: string[]; ours?: boolean };

const LANES: Lane[] = [
  {
    name: "A collection centre that sends samples out",
    steps: [
      "Sample given in Ara",
      "Packed and sent to another city",
      "Tested there",
      "Usually the next day or later",
    ],
  },
  {
    name: "Divyam Diagnostics",
    steps: [
      "Sample given in Ara",
      "Tested in our own lab, same building",
      "Checked twice",
      "Ready the same day*",
    ],
    ours: true,
  },
];

const LANE_HEADERS = ["Step 1", "Step 2", "Step 3", "Report"];

/** Section 4. Petrol band. No competitor named, no button inside the band. */
export function ReportTodaySection() {
  return (
    <section
      id="report-time"
      aria-labelledby="report-time-heading"
      className="scroll-section bg-primary"
    >
      <div className="section-shell">
        <Eyebrow onDark>Why our reports come faster</Eyebrow>
        <SectionHeading id="report-time-heading" onDark>
          Show your doctor the report today, not tomorrow.
        </SectionHeading>
        <SectionSub onDark>
          Routine samples are tested right here in Ara, so they don't wait for a courier.
        </SectionSub>

        <div className="mt-10 space-y-5">
          {LANES.map((lane) => (
            <div
              key={lane.name}
              className={
                lane.ours
                  ? "rounded-xl border-2 border-brass bg-background p-4 text-foreground sm:p-5"
                  : "rounded-xl border border-primary-foreground/35 p-4 text-primary-foreground sm:p-5"
              }
            >
              <p
                className={
                  lane.ours ? "text-lg font-semibold text-primary" : "text-lg font-semibold"
                }
              >
                {lane.name}
              </p>
              <ol className={lane.ours ? "lane-steps lane-steps-ours" : "lane-steps"}>
                {lane.steps.map((step, index) => (
                  <li key={step} className="lane-step">
                    <span className="block text-xs font-semibold tracking-[0.08em] uppercase opacity-90">
                      {LANE_HEADERS[index]}
                    </span>
                    <span
                      className={
                        index === 3 ? "mt-1 block text-base font-semibold" : "mt-1 block text-base"
                      }
                    >
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-primary-foreground">
          *Same day depends on the test and the day's workload. Advanced tests like biopsies and
          genetic tests take longer at any lab; we tell you the time when you book.
        </p>
      </div>
    </section>
  );
}
