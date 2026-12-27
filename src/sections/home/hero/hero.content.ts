import lashes from '@/assets/images/pages/home/hero/trabalho-4.webp';
import browsSide from '@/assets/images/pages/home/hero/trabalho-2-normal.webp';
import browsFront from '@/assets/images/pages/home/hero/trabalho-3.webp';
import detail from '@/assets/images/pages/home/hero/trabalho-5.webp';

import fifthWork from '@/assets/images/pages/home/hero/trabalho-6-normal.webp';

export const heroContent = {
  title: 'Luxe Beauty',
  description: 'Seu olhar e sua beleza em cada detalhe.',
  cta: 'Agendar horário',
  photos: [
    {
      image: fifthWork,
      alt: 'Close de cílios e sobrancelhas da quinta fotografia enviada',
    },
    {
      image: lashes,
      alt: 'Detalhes dos cílios e das sobrancelhas com os olhos fechados',
    },
    {
      image: browsSide,
      alt: 'Design de sobrancelhas visto em ângulo lateral',
    },
    {
      image: browsFront,
      alt: 'Vista frontal do design das duas sobrancelhas',
    },
    {
      image: detail,
      alt: 'Close dos cílios e das sobrancelhas em ângulo',
    },
  ],
} as const;
