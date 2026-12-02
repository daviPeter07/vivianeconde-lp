import { contato } from './empresa';

/** Link que abre a conversa com a Vivi no WhatsApp, já com a mensagem escrita. */
export function whatsappLink(mensagem = 'Olá, Vivi! Vim pelo site do Espaço da Vivi.') {
  return `https://api.whatsapp.com/send?phone=${contato.whatsapp}&text=${encodeURIComponent(mensagem)}`;
}
