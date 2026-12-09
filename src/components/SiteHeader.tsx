import { List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import { BrandLogo, WhatsAppLink } from "@/components/SitePrimitives";
import { navigation } from "@/config/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 40);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header
      className={`site-header ${scrolled || menuOpen ? "is-scrolled" : ""}`}
    >
      <div className="header-inner">
        <a
          href="#inicio"
          className="header-brand"
          aria-label="Júnior Car Auto Mecânica, início"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo />
        </a>

        <nav className="desktop-navigation" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-action">
          <WhatsAppLink className="button button-header">
            Agendar atendimento
          </WhatsAppLink>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={24} />
          ) : (
            <List aria-hidden="true" size={26} />
          )}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Navegação principal para celular"
        >
          <div className="mobile-navigation-inner">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <WhatsAppLink className="button button-primary mobile-menu-action">
              Agendar atendimento
            </WhatsAppLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
