import { describe, expect, it } from "vitest";
import { whatsappLink, WHATSAPP_NUMBER } from "./whatsapp";

describe("whatsappLink", () => {
  it("monta o link sem mensagem", () => {
    expect(whatsappLink()).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
  });

  it("codifica acentos e espaços da mensagem", () => {
    expect(whatsappLink("Olá! Quero o PC Gamer")).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1!%20Quero%20o%20PC%20Gamer`,
    );
  });

  it("ignora mensagem só com espaços", () => {
    expect(whatsappLink("   ")).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
  });
});
