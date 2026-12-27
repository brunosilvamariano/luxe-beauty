import { contact } from '@/config/contact';

type FaqItem = {
  id: string;
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    id: 'servicos',
    question: 'Quais serviços a Luxe Beauty oferece?',
    answer:
      'A Luxe Beauty oferece extensão de cílios, design de sobrancelhas e epilação com cera. Converse com a Janice para saber mais sobre o atendimento que você deseja.',
  },
  {
    id: 'agendamento',
    question: 'Como agendar com a Janice?',
    answer:
      'Envie uma mensagem pelo WhatsApp, informe o serviço desejado e consulte os horários disponíveis. Combine os detalhes com a Janice antes de confirmar seu agendamento.',
  },
  {
    id: 'localizacao',
    question: 'Onde fica a Luxe Beauty?',
    answer: `Na ${contact.address.street}, bairro ${contact.address.neighborhood}, em ${contact.address.city}, ${contact.address.state}. CEP ${contact.address.postalCode}. Recebemos clientes de Joinville, do Boehmerwald e de bairros próximos, com horário marcado. Abra o mapa para consultar a rota.`,
    href: contact.mapsUrl,
    linkLabel: 'Ver localização no Google Maps',
  },
  {
    id: 'efeito',
    question: 'Posso conversar sobre o resultado que desejo?',
    answer:
      'Sim. Conte à Janice como você gostaria de valorizar seu olhar e tire suas dúvidas sobre cílios ou sobrancelhas antes de agendar.',
  },
  {
    id: 'valores',
    question: 'Como consultar os valores?',
    answer:
      'Informe pelo WhatsApp qual serviço você procura. A Janice pode esclarecer os valores e os detalhes do atendimento antes da confirmação do horário.',
  },
  {
    id: 'cuidados',
    question: 'Onde posso tirar dúvidas sobre os cuidados?',
    answer:
      'Peça à Janice as orientações relacionadas ao serviço escolhido, incluindo o que fazer antes e depois do atendimento. Se alguma dúvida permanecer, entre em contato pelo WhatsApp.',
  },
];
