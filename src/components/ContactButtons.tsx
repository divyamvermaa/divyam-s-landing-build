import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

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

function openOutsideIframe(event: MouseEvent<HTMLAnchorElement>, url: string) {
  if (window.self === window.top) return;

  event.preventDefault();
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (popup) return;

  try {
    if (window.top) {
      window.top.location.href = url;
      return;
    }
  } catch {
    // Cross-origin frames may prevent navigation of the top window.
  }

  window.location.href = url;
}

export function WhatsAppButton({
  message,
  section,
  label,
  children,
  className,
}: WhatsAppButtonProps) {
  const url = waLink(message);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(event) => {
        trackClick("whatsapp_click", section, label);
        openOutsideIframe(event, url);
      }}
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
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPS_QUERY)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(event) => {
        trackClick("directions_click", section, label);
        openOutsideIframe(event, url);
      }}
      {...props}
    >
      {children}
    </a>
  );
}