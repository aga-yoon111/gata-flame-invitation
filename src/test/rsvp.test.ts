import { describe, expect, it } from "vitest";
import { rsvpSchema } from "@/lib/rsvp";
import { CALENDAR_URL, PIX_KEY, whatsappConfirmationUrl } from "@/lib/party";

describe("confirmação de presença", () => {
  it("aceita nome e sobrenome", () => {
    expect(rsvpSchema.safeParse({ fullName: "  Katniss Everdeen " }).success).toBe(true);
  });
  it("recusa só o primeiro nome ou vazio", () => {
    expect(rsvpSchema.safeParse({ fullName: "Katniss" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ fullName: "   " }).success).toBe(false);
  });

  it("abre o WhatsApp da Ágata com o nome digitado", () => {
    const url = new URL(whatsappConfirmationUrl("Katniss Everdeen"));
    expect(`${url.origin}${url.pathname}`).toBe("https://wa.me/5511913224503");
    expect(url.searchParams.get("text")).toContain("Meu nome é Katniss Everdeen");
    expect(url.searchParams.get("text")).toContain("confirmo minha presença na festa da Ágata");
  });

  it("usa a chave Pix atualizada", () => {
    expect(PIX_KEY).toBe("102ce4fa-f44b-4be6-aa23-b35e39edfaa8");
  });

  it("agenda das 19:45 de 20/02 às 2h de 21/02, no Espaço Gattai", () => {
    const url = new URL(CALENDAR_URL);
    expect(url.searchParams.get("dates")).toBe("20270220T224500Z/20270221T050000Z");
    expect(url.searchParams.get("location")).toContain("Espaço Gattai");
    expect(url.searchParams.get("location")).toContain("R. Líbero Carnicelli, 199");
  });
});
