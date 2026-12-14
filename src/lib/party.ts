export const PIX_KEY = "102ce4fa-f44b-4be6-aa23-b35e39edfaa8";

const WHATSAPP_NUMBER = "5511913224503";

export function whatsappConfirmationUrl(fullName: string) {
  const message = `Olá! Meu nome é ${fullName} e confirmo minha presença na festa da Ágata. Nos vemos na arena! 🔥❤️`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const calendarQuery = new URLSearchParams({
  action: "TEMPLATE",
  text: "XVI anos de Ágata",
  // Horário de Brasília (UTC-3): 20/02 às 19:45 até 21/02 às 2h.
  dates: "20270220T224500Z/20270221T050000Z",
  location: "Espaço Gattai — R. Líbero Carnicelli, 199 - Bela Vista, Osasco - SP, 06060-190",
  details: "A Colheita começa às 19:45. Que a sorte esteja sempre ao seu favor!",
});

export const CALENDAR_URL = `https://calendar.google.com/calendar/render?${calendarQuery.toString()}`;
