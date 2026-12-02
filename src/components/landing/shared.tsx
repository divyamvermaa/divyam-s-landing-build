import type { ReactNode } from "react";

import { WhatsAppButton } from "@/components/ContactButtons";
import { REPLY_PROMISE } from "@/config/site";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "font-mono text-[12px] font-medium tracking-[0.14em] uppercase",
        onDark ? "text-primary-foreground" : "text-muted-foreground",
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  children,
  onDark = false,
}: {
  id?: string;
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <h2 id={id} className={cn("section-heading mt-3", onDark && "text-primary-foreground")}>
      {children}
    </h2>
  );
}

export function SectionSub({
  children,
  onDark = false,
}: {
  children: ReactNode;
  onDark?: boolean;
}) {
  return (
    <p
      className={cn(
        "mt-4 max-w-2xl text-lg leading-relaxed",
        onDark ? "text-primary-foreground" : "text-muted-foreground",
      )}
    >
      {children}
    </p>
  );
}

/** "Under every booking button on the page" line. */
export function ReplyLine({ className }: { className?: string }) {
  return (
    <p className={cn("mt-3 text-[15px] leading-snug text-foreground", className)}>
      {REPLY_PROMISE}
    </p>
  );
}

type BookButtonProps = {
  message: string;
  section: string;
  children: string;
  className?: string;
};

/** Booking Green WhatsApp button. Never place it on the Petrol band (2.15:1). */
export function BookButton({ message, section, children, className }: BookButtonProps) {
  return (
    <WhatsAppButton
      message={message}
      section={section}
      label={children}
      className={cn("booking-button focus-ring px-6", className)}
    >
      {children}
    </WhatsAppButton>
  );
}

/** Quieter WhatsApp action: Petrol outline, for secondary actions and small rows. */
export function OutlineWhatsApp({ message, section, children, className }: BookButtonProps) {
  return (
    <WhatsAppButton
      message={message}
      section={section}
      label={children}
      className={cn("outline-button focus-ring px-4", className)}
    >
      {children}
    </WhatsAppButton>
  );
}
