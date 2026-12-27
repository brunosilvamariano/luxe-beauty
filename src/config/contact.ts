export const contact = {
  instagram: 'https://www.instagram.com/higienizacaofritz/',
  whatsappNumber: '5547999051278',
  whatsappDisplay: '+55 47 99905-1278',
} as const;
export function whatsappUrl(context?: string) {
  const message = context
    ? 'Olá! Conheci o Fritz pelo site e gostaria de conversar sobre ' +
      context +
      '.'
    : 'Olá, equipe Fritz! Vim pelo site e gostaria de solicitar um orçamento para higienização ou impermeabilização. Posso enviar fotos do estofado e informar meu bairro e cidade?';
  return (
    'https://wa.me/' +
    contact.whatsappNumber +
    '?text=' +
    encodeURIComponent(message)
  );
}

/** Contato confirmado para a nova abertura Luxe Beauty. */
export const luxeBeautyContact = {
  whatsappNumber: '5547988371308',
  whatsappDisplay: '+55 47 98837-1308',
} as const;

export function luxeBeautyBookingUrl() {
  const message =
    'Olá, Luxe Beauty! Vim pelo site e gostaria de consultar os serviços e agendar um horário.';
  return (
    'https://wa.me/' +
    luxeBeautyContact.whatsappNumber +
    '?text=' +
    encodeURIComponent(message)
  );
}
