import { describe, expect, it } from "vitest";
import { getActiveWorkshops, getAjustesCourse, whatsappLink } from "@/lib/site";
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
    expect(prompt).toContain("Idade: de 7 a 15 anos");
    expect(prompt).toContain("Restam 2 vagas");
    expect(prompt).not.toContain("Consulte a equipe sobre a idade indicada");
  });
  it("uses the confirmed children's age and remaining places", () => {
    const workshop = getActiveWorkshops(new Date("2026-12-24T12:00:00Z")).find((w) => w.id === "infantil")!;
    expect(workshop.age).toBe("de 7 a 15 anos");
    expect(workshop.badge).toBe("Restam 2 vagas");
    expect(workshop.payment).toBe("Pix ou cartão em até 2x");
    expect(workshop.answer).toContain("É para crianças e adolescentes de 7 a 15 anos.");
    expect(workshop.answer).not.toContain("Consulte a equipe sobre a idade indicada.");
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

describe("Ajustes class cutoff in America/Recife", () => {
  it.each(["2026-12-24T12:00:00Z", "2027-01-10T02:59:59.999Z"])("announces January 9 through its last instant: %s", (date) => {
    const course = getAjustesCourse(new Date(date));
    expect(course.duration).toBe("3 meses");
    expect(course.period).toBe("Próxima turma: 09/01/2027");
    expect(course.cta).toBe("Garantir Vaga");
  });
  it.each(["2027-01-10T03:00:00Z", "2027-02-01T12:00:00Z"])("reverts the date and CTA after January 9: %s", (date) => {
    const course = getAjustesCourse(new Date(date));
    expect(course.duration).toBe("3 meses");
    expect(course.price).toBe("R$ 300,00");
    expect(course.priceLabel).toBe("Mensalidade");
    expect(course.totalPrice).toBe("R$ 900,00");
    expect(course.period).toBe("Próxima turma: consulte a equipe");
    expect(course.cta).toBe("Quero saber da próxima turma");
    const prompt = buildSystemPrompt(new Date(date));
    expect(prompt).toContain("Ajustes e Reformas: duração de 3 meses");
    expect(prompt).toContain("Próxima turma: consulte a equipe");
    expect(prompt).toContain("Ação de contato: Quero saber da próxima turma");
    expect(prompt).not.toContain("09/01/2027");
  });
});