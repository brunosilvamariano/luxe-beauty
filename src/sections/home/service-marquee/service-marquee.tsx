import Image from 'next/image';
import lashesIcon from '@/assets/icons/iconoven/false-lashes.svg';
import browsIcon from '@/assets/icons/iconoven/eyebrow.svg';
import waxingIcon from '@/assets/icons/iconoven/waxing-strip.svg';
import { contact } from '@/config/contact';
import { serviceCatalog } from '@/sections/home/services/services.content';
import './service-marquee.css';

const serviceIcons = [lashesIcon, browsIcon, waxingIcon] as const;

export function ServiceMarquee() {
  return (
    <section
      id="conexoes"
      className="signature-marquee"
      aria-label="Serviços da Luxe Beauty"
    >
      <div className="signature-inner wrap">
        <div className="signature-intro">
          <p className="signature-label">
            Luxe Beauty · {contact.address.city}
          </p>
          <p className="signature-title">
            Beleza em cada <em>detalhe.</em>
          </p>
        </div>
        {/* biome-ignore lint/a11y/noRedundantRoles: Preserve list announcements in Safari when list-style is none. */}
        <ul className="signature-services" role="list">
          {serviceCatalog.map((service, index) => (
            <li key={service}>
              <a
                href="/#servicos"
                aria-label={`Conhecer ${service.toLowerCase()}`}
              >
                <Image
                  src={serviceIcons[index]}
                  width={30}
                  height={30}
                  alt=""
                  aria-hidden="true"
                />
                <span>{service}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
