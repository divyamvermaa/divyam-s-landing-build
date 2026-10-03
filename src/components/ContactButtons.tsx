import type { AnchorHTMLAttributes, ReactNode } from "react";

import { PHONE_TEL, waLink } from "@/config/site";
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