import { describe, expect, it } from "vitest";
import { buildSystemPrompt } from "@/lib/chat.server";

describe("assistant system prompt", () => {
  const prompt = buildSystemPrompt(new Date("2026-12-24T12:00:00Z"));

  it("states the real course prices", () => {
    expect(prompt).toContain("R$ 300,00");
    expect(prompt).toContain("R$ 600,00");
  });

  it("states the real durations", () => {
    expect(prompt).toContain("3 meses");
    expect(prompt).toContain("1 mês e meio");
  });

  it("states the Ajustes e Reformas course facts", () => {
    expect(prompt).toContain("Ajustes e Reformas");
    expect(prompt).toContain("Ajustes e Reformas: duração de 3 meses");
    expect(prompt).toContain("Próxima turma: 09/01/2027");
    expect(prompt).toContain("Ação de contato: Garantir Vaga");
    expect(prompt).toContain("mensalidade de R$ 300,00 por mês; total do curso de R$ 900,00 (3 meses)");
    const ajustesFacts = prompt.split("\n").find((line) => line.startsWith("- Curso de Ajustes e Reformas:"))!;
    expect(ajustesFacts).not.toContain("parcelado em até 2x");
    expect(ajustesFacts).not.toContain("investimento de R$ 300,00");
    expect(ajustesFacts).toContain("Não apresentar a mensalidade como valor total nem oferecer parcelamento em 2x");
    expect(prompt).toContain("1 aluno por máquina");
  });

  it("mentions the digital products", () => {
    expect(prompt).toContain("Corte e Costura do Zero");
    expect(prompt).toContain("Precificação");
  });

  it("includes both WhatsApp contacts", () => {
    expect(prompt).toContain("(81) 99132-4803");
    expect(prompt).toContain("(81) 98652-7779");
  });

  it("includes the official address", () => {
    expect(prompt).toContain("Av. Visconde de Suassuna, 337, Loja 7, Santo Amaro. Recife-PE.");
  });

  it("forbids inventing schedules, dates, discounts and installments", () => {
    expect(prompt).toMatch(/[Nn]unca invente/);
    expect(prompt).toContain("horários");
    expect(prompt).toContain("parcelamentos");
  });
});
