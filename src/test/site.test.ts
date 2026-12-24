import { describe, expect, it } from "vitest";
import { address, businessName, contactEmail, courses, mapsEmbedUrl, mapsRouteUrl, mapsSearchUrl, materiais, whatsappLink } from "@/lib/site";

describe("site info", () => {
  it("uses the confirmed public business identity and contact email", () => {
    expect(businessName).toBe("Maison da Costura");
    expect(contactEmail).toBe("contato@maisondacostura.com.br");
  });
  it("uses the updated street address with Loja 7 and without the old shop or gallery", () => {
    expect(address).toBe("Av. Visconde de Suassuna, 337, Loja 7, Santo Amaro. Recife-PE.");
  });
  it("all map links point to the updated address", () => {
    const destination = "Av. Visconde de Suassuna, 337, Santo Amaro, Recife, PE";
    expect(new URL(mapsSearchUrl).searchParams.get("query")).toBe(destination);
    expect(new URL(mapsRouteUrl).searchParams.get("destination")).toBe(destination);
    expect(new URL(mapsEmbedUrl).searchParams.get("q")).toBe(destination);
  });
  it("Corte e Costura costs R$ 300,00 per month", () => {
    expect(courses.costura.price).toBe("R$ 300,00");
    expect(courses.costura.priceLabel).toBe("Mensalidade");
  });
  it("Modelagem costs R$ 600,00 total", () => {
    expect(courses.modelagem.price).toBe("R$ 600,00");
    expect(courses.modelagem.priceLabel).toBe("Valor total do curso");
  });
  it("Ajustes e Reformas costs R$ 300,00 per month and R$ 900,00 for 3 months", () => {
    expect(courses.ajustes.price).toBe("R$ 300,00");
    expect(courses.ajustes.priceLabel).toBe("Mensalidade");
    expect(courses.ajustes.totalPrice).toBe("R$ 900,00");
    expect(courses.ajustes.duration).toBe("3 meses");
    expect(courses.ajustes.perMachine).toBe("1 aluno por máquina");
    expect(courses.ajustes).not.toHaveProperty("schedule");
    expect(courses.ajustes).not.toHaveProperty("spots");
  });
  it("digital products use the official Kiwify payment links", () => {
    const ebook = materiais.find((m) => m.id === "ebook-corte-costura")!;
    const guia = materiais.find((m) => m.id === "guia-precificacao")!;
    expect(ebook.url).toBe("https://pay.kiwify.com.br/tDF58eq");
    expect(guia.url).toBe("https://pay.kiwify.com.br/9J86mah");
  });
  it("WhatsApp links use the right numbers and course", () => {
    expect(whatsappLink("tatiana")).toContain("wa.me/5581991324803");
    expect(whatsappLink("laura", "modelagem")).toContain("wa.me/5581986527779");
    expect(decodeURIComponent(whatsappLink("laura", "modelagem"))).toContain("curso de Modelagem");
  });
  it("Ajustes WhatsApp message is ready with the course name for both attendants", () => {
    for (const id of ["tatiana", "laura"] as const) {
      const msg = decodeURIComponent(whatsappLink(id, "ajustes"));
      expect(msg).toContain("curso de Ajustes e Reformas");
      expect(msg).toContain("Maison da Costura");
    }
  });
});
