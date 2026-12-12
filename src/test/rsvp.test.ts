import { describe, expect, it } from "vitest";
import { rsvpSchema } from "@/lib/rsvp";

describe("confirmação de presença", () => {
  it("aceita nome e sobrenome", () => {
    expect(rsvpSchema.safeParse({ fullName: "  Katniss Everdeen " }).success).toBe(true);
  });
  it("recusa só o primeiro nome ou vazio", () => {
    expect(rsvpSchema.safeParse({ fullName: "Katniss" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ fullName: "   " }).success).toBe(false);
  });
});
