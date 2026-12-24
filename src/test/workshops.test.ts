import { describe, expect, it } from "vitest";
import { getActiveWorkshops, whatsappLink } from "@/lib/site";
import { buildSystemPrompt } from "@/lib/chat.server";

describe("January workshops in America/Recife", () => {
  it("keeps both workshops before their dates", () => {
    expect(getActiveWorkshops(new Date("2026-12-24T12:00:00Z")).map((w) => w.id)).toEqual(["infantil", "crepagem"]);
  });
  it("keeps the children's workshop until the end of January 22 in Recife", () => {
    expect(getActiveWorkshops(new Date("2027-01-23T02:59:59.999Z")).map((w) => w.id)).toEqual(["infantil", "crepagem"]);
  });
  it("hides only the children's workshop at midnight on January 23 in Recife", () => {
    expect(getActiveWorkshops(new Date("2027-01-23T03:00:00Z")).map((w) => w.id)).toEqual(["crepagem"]);
  });
  it("keeps crepagem until the end of January 25 in Recife", () => {
    expect(getActiveWorkshops(new Date("2027-01-26T02:59:59.999Z")).map((w) => w.id)).toEqual(["crepagem"]);
  });
  it("has no workshops at midnight on January 26 in Recife", () => {
    expect(getActiveWorkshops(new Date("2027-01-26T03:00:00Z"))).toEqual([]);
  });
  it("includes the workshop name and date in WhatsApp messages for both attendants", () => {
    for (const workshop of getActiveWorkshops(new Date("2026-12-24T12:00:00Z"))) {
      for (const contact of ["tatiana", "laura"] as const) {
        const message = new URL(whatsappLink(contact, workshop.id)).searchParams.get("text");
        expect(message).toContain(workshop.name);
        expect(message).toContain(workshop.date);
      }
    }
  });
  it("gives the assistant the confirmed workshop facts", () => {
    const prompt = buildSystemPrompt(new Date("2026-12-24T12:00:00Z"));
    expect(prompt).toContain("18/01 a 22/01/2027");
    expect(prompt).toContain("13h às 16h");
    expect(prompt).toContain("25/01/2027");
    expect(prompt).toContain("R$ 120,00, com material incluso");
    expect(prompt).toContain("Turma de 8 vagas");
    expect(prompt).toContain("Consulte a equipe sobre a idade indicada");
  });
  it("removes the children's workshop from the assistant after its last day", () => {
    const prompt = buildSystemPrompt(new Date("2027-01-23T03:00:00Z"));
    expect(prompt).not.toContain("Oficina de Corte e Costura Infantil");
    expect(prompt).toContain("Oficina de Modelagem Tridimensional em Crepagem");
  });
  it("offers no expired workshops through the assistant", () => {
    const prompt = buildSystemPrompt(new Date("2027-01-26T03:00:00Z"));
    expect(prompt).not.toContain("18/01 a 22/01/2027");
    expect(prompt).not.toContain("25/01/2027");
    expect(prompt).toContain("Não há oficinas ativas");
  });
});