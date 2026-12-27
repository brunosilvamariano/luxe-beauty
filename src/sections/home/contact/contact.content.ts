import lashesPhoto from '@/assets/images/pages/home/hero/trabalho-4.webp';
import browsPhoto from '@/assets/images/pages/home/hero/trabalho-3.webp';
import sidePhoto from '@/assets/images/pages/home/hero/trabalho-2-normal.webp';
import detailPhoto from '@/assets/images/pages/home/hero/trabalho-5.webp';
import beautyPhoto from '@/assets/images/pages/home/hero/trabalho-6-normal.webp';

export const contactContent = {
  title: 'Seu momento',
  accent: 'de beleza',
  description:
    'Extensão de cílios, design de sobrancelhas e epilação com cera.',
  guidance: 'Fale com a Janice para tirar dúvidas e agendar seu horário.',
} as const;

export const contactPhotos = [
  {
    image: lashesPhoto,
    alt: 'Detalhes dos cílios finalizados com os olhos fechados',
  },
  { image: browsPhoto, alt: 'Design de sobrancelhas visto de frente' },
  {
    image: sidePhoto,
    alt: 'Resultado do design de sobrancelhas em ângulo lateral',
  },
  {
    image: detailPhoto,
    alt: 'Detalhes de cílios e sobrancelhas em um trabalho da Janice',
  },
  { image: beautyPhoto, alt: 'Close de cílios e sobrancelhas na Luxe Beauty' },
] as const;
