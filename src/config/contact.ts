export const contact = {
  instagram: 'https://www.instagram.com/luxebeauty_jv/',
  whatsappNumber: '5547988371308',
  whatsappDisplay: '+55 47 98837-1308',
  mapsUrl: 'https://www.google.com/maps?cid=4267327924287389344',
  address: {
    street: 'Rua Attílio Vinotti, 81',
    neighborhood: 'Boehmerwald',
    city: 'Joinville',
    state: 'SC',
    postalCode: '89235-300',
  },
} as const;
export function whatsappUrl(context?: string) {
  const message = context
    ? 'Olá! Conheci a Luxe Beauty pelo site e gostaria de conversar sobre ' +
      context +
      '.'
    : 'Olá, Luxe Beauty! Vim pelo site e gostaria de consultar os serviços e agendar um horário.';
  return (
    'https://wa.me/' +
    contact.whatsappNumber +
    '?text=' +
    encodeURIComponent(message)
  );
}

/** Mesmo contato confirmado em todas as seções. */
export const luxeBeautyContact = contact;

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
