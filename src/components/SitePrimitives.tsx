import { Star } from "@phosphor-icons/react";
import { siWhatsapp } from "simple-icons";
import type { ReactNode } from "react";

import { whatsappUrl } from "@/config/site";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/logo-junior-car.png"
      alt="Júnior Car Auto Mecânica"
      width="830"
      height="570"
      className={`brand-logo ${className}`}
    />
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function RatingStars({ className = "" }: { className?: string }) {
  return (
    <span className={`rating-stars ${className}`} aria-label="Cinco estrelas">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden="true" weight="fill" />
      ))}
    </span>
  );
}

export function WhatsAppLink({
  children,
  className = "button button-primary",
  showIcon = false,
  tabIndex,
}: {
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  tabIndex?: number;
}) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label={typeof children === "string" ? children : "Falar pelo WhatsApp"}
      tabIndex={tabIndex}
    >
      {showIcon ? <WhatsAppIcon className="button-icon" /> : null}
      <span>{children}</span>
    </a>
  );
}
