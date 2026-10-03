import type { AnchorHTMLAttributes, ReactNode } from "react";

import { MAPS_QUERY, PHONE_TEL, waLink } from "@/config/site";
import { trackClick } from "@/lib/analytics";

type SharedProps = {
  section: string;
  label: string;
  children: ReactNode;
  className?: string;
};

type WhatsAppButtonProps = SharedProps & {
  message: string;
};

export function WhatsAppButton({
  message,
  section,
  label,
  children,
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => trackClick("whatsapp_click", section, label)}
    >
      {children}
    </a>
  );
}

type CallButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">;

export function CallButton({ section, label, children, className, ...props }: CallButtonProps) {
  return (
    <a
      href={PHONE_TEL}
      className={className}
      onClick={() => trackClick("call_click", section, label)}
      {...props}
    >
      {children}
    </a>
  );
}

type DirectionsButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "target" | "rel">;

export function DirectionsButton({ section, label, children, className, ...props }: DirectionsButtonProps) {
  return (
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={() => trackClick("directions_click", section, label)}
      {...props}
    >
      {children}
    </a>
  );
}