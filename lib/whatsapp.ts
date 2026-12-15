export const WHATSAPP_NUMBER = "5511999707684";
export const WHATSAPP_DISPLAY = "(11) 99970-7684";

/** Link do WhatsApp da loja, com mensagem opcional já preenchida. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
