import { siteConfig } from '../config';

export interface WhatsappMessageData {
  name: string;
  type: string;
  date: string;
  details: string;
}

/**
 * Gera a URL preenchida do WhatsApp com base nos dados do formulário de contato.
 */
export const generateWhatsappLink = (data: WhatsappMessageData): string => {
  const text = `Olá Victor! Gostaria de solicitar um orçamento.\n\n*Nome:* ${data.name}\n*Tipo de Evento:* ${data.type}\n*Data Prevista:* ${data.date}\n*Detalhes:* ${data.details}`;
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
};
