import Image from 'next/image';
import luxeBeauty from '@/assets/images/shared/luxe-beauty/luxe-beauty-horizontal.svg';
export function Brand() {
  return (
    <a
      className="brand tw:flex tw:items-center"
      href="/#inicio"
      aria-label="Luxe Beauty — início"
    >
      <Image
        src={luxeBeauty}
        alt=""
        width={240}
        height={55}
        className="brand-logo"
      />
    </a>
  );
}

import './brand.css';
