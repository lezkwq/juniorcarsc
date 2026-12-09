import { useEffect, useState } from "react";

import { WhatsAppIcon, WhatsAppLink } from "@/components/SitePrimitives";
import { whatsappUrl } from "@/config/site";

export function WhatsAppActions() {
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry?.isIntersecting ?? true),
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="desktop-whatsapp"
        aria-label="Conversar com a Júnior Car pelo WhatsApp"
      >
        <WhatsAppIcon className="whatsapp-floating-icon" />
      </a>

      <div
        className={`mobile-conversion ${heroVisible ? "" : "is-visible"}`}
        aria-hidden={heroVisible}
      >
        <WhatsAppLink
          className="button button-whatsapp mobile-conversion-button"
          showIcon
          tabIndex={heroVisible ? -1 : 0}
        >
          Agendar pelo WhatsApp
        </WhatsAppLink>
      </div>
    </>
  );
}
