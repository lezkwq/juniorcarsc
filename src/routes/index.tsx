import { createFileRoute } from "@tanstack/react-router";

import { SiteHeader } from "@/components/SiteHeader";
import {
  About,
  Contact,
  Differentials,
  Faq,
  FinalConversion,
  Hero,
  Reviews,
  Services,
  SiteFooter,
  TechnicalCapacity,
} from "@/components/SiteSections";
import { WhatsAppActions } from "@/components/WhatsAppActions";
import { siteConfig } from "@/config/site";

const seoTitle = "Júnior Car Auto Mecânica | Oficina Mecânica em Tubarão, SC";
const seoDescription =
  "Oficina mecânica em Tubarão para veículos nacionais e importados. Serviços de motor, freios, suspensão, câmbio, injeção eletrônica e revisão geral.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  taxID: siteConfig.cnpj,
  telephone: siteConfig.phoneInternational,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: "Tubarão",
    addressRegion: "SC",
    postalCode: siteConfig.address.postalCode,
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.coordinates.latitude,
    longitude: siteConfig.coordinates.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:30",
      closes: "18:20",
    },
  ],
  sameAs: [siteConfig.instagramUrl],
  hasMap: siteConfig.mapsUrl,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seoTitle },
      { name: "description", content: seoDescription },
      { property: "og:title", content: seoTitle },
      { property: "og:description", content: seoDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/images/hero-bmw-grafite.jpg",
        media: "(min-width: 768px)",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "image",
        href: "/images/hero-bmw-grafite-vertical.jpg",
        media: "(max-width: 767px)",
        fetchPriority: "high",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Differentials />
        <Services />
        <TechnicalCapacity />
        <About />
        <Reviews />
        <Faq />
        <Contact />
        <FinalConversion />
      </main>
      <SiteFooter />
      <WhatsAppActions />
    </>
  );
}
