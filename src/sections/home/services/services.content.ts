import cilios from '@/assets/images/pages/home/hero/trabalho-4.webp';
import sobrancelhas from '@/assets/images/pages/home/hero/trabalho-3.webp';
import epilacao from '@/assets/images/pages/home/services/epilacao.webp';

export const serviceCards = [
  {
    title: 'Extensão de cílios',
    photo: cilios,
    photoAlt: 'Detalhe dos cílios finalizados com os olhos fechados',
    details: [
      'Destaque para o seu olhar',
      'Converse sobre o efeito desejado',
      'Consulte horários pelo WhatsApp',
    ],
  },
  {
    title: 'Design de sobrancelhas',
    photo: sobrancelhas,
    photoAlt: 'Vista frontal das sobrancelhas definidas',
    details: [
      'Valorização do desenho natural',
      'Cuidado em cada detalhe',
      'Agendamento pelo WhatsApp',
    ],
  },
  {
    title: 'Epilação com cera',
    photo: epilacao,
    photoAlt: 'Detalhe da pele das pernas sem pelos aparentes',
    details: [
      'Remoção de pelos com cera',
      'Cuidados com a pele',
      'Consulte as áreas de atendimento',
    ],
  },
] as const;
export const serviceCatalog = [
  'Extensão de cílios',
  'Design de sobrancelhas',
  'Epilação com cera',
] as const;
