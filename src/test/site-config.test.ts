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

  it("usa o link exato da Júnior Car em todos os acessos ao Google Maps", () => {
    expect(siteConfig.mapsUrl).toBe(
      "https://www.google.com/maps/place/J%C3%BAnior+Car+Auto+Mec%C3%A2nica/@-28.4455578,-49.0258142,15z/data=!4m15!1m8!3m7!1s0x952143767300c151:0xf5e673f27e45ca37!2sJ%C3%BAnior+Car+Auto+Mec%C3%A2nica!8m2!3d-28.4457055!4d-49.0260052!10e1!16s%2Fg%2F11zcjg4kms!3m5!1s0x952143767300c151:0xf5e673f27e45ca37!8m2!3d-28.4457055!4d-49.0260052!16s%2Fg%2F11zcjg4kms?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    );
  });
});
