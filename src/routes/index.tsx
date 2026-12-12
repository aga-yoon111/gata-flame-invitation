import { createFileRoute } from "@tanstack/react-router";
import { Invite } from "@/components/invite/Invite";

const title = "XVI anos de Ágata — Você foi escolhido";
const description =
  "Você foi escolhido. Abra o convite para os 16 anos de Ágata, uma noite inspirada em Jogos Vorazes.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invite,
});
