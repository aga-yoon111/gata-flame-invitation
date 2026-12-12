import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { rsvpSchema } from "./rsvp";

export const confirmPresence = createServerFn({ method: "POST" })
  .inputValidator((d) => rsvpSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("rsvps")
      .insert({ id, full_name: data.fullName });
    if (error) {
      console.error("rsvp insert failed", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true }; // robô: guardado, sem e-mail
    const result = await notifyOwner(
      {
        subject: "Nova confirmação de presença — XVI anos de Ágata",
        text: `${data.fullName} confirmou presença na festa.`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `rsvp-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
