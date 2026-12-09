import { describe, expect, it } from "vitest";

import {
  reviews,
  serviceGroups,
  siteConfig,
  whatsappUrl,
} from "@/config/site";

describe("Conteúdo comercial da Júnior Car", () => {
  it("usa o WhatsApp informado com a mensagem inicial correta", () => {
    const url = new URL(whatsappUrl);

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5548996193771");
    expect(url.searchParams.get("text")).toBe(
      "Olá! Encontrei a Júnior Car pelo site e gostaria de informações sobre atendimento para meu veículo.",
    );
  });

  it("mantém a nota e a quantidade de avaliações centralizadas", () => {
    expect(siteConfig.google.rating).toBe("5,0");
    expect(siteConfig.google.reviewCount).toBe(38);
    expect(reviews).toHaveLength(3);
  });

  it("apresenta exatamente os oito serviços confirmados", () => {
    expect(serviceGroups.flatMap((group) => [...group.services])).toEqual([
      "Motor",
      "Injeção eletrônica",
      "Câmbio",
      "Embreagem",
      "Freios",
      "Suspensão",
      "Troca de óleo",
      "Revisão geral",
    ]);
  });

  it("usa as coordenadas reais no link oficial do mapa", () => {
    expect(siteConfig.mapsUrl).toBe(
      "https://www.google.com/maps/search/?api=1&query=-28.4457055%2C-49.0260052",
    );
  });
});
