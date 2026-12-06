import { contato } from '../../core/empresa';
import { whatsappLink } from '../../core/whatsapp';
import { IconName } from '../../shared/ui/icon/icon';

// Endereço, horário e e-mail ficam de fora: a cliente não divulga endereço nem horário e não tem e-mail.

export interface Canal {
  icone: IconName;
  rotulo: string;
  valor: string;
  href: string;
}

export const canais: Canal[] = [
  { icone: 'whatsapp', rotulo: 'WhatsApp', valor: contato.telefone, href: whatsappLink() },
  {
    icone: 'instagram',
    rotulo: 'Instagram',
    valor: contato.instagram.usuario,
    href: contato.instagram.url,
  },
];

export const assuntos = [
  'Dúvida sobre um produto',
  'Montar um presente',
  'Pedido que já fiz',
  'Outro assunto',
];
