import Image from 'next/image';
import circleCheck from '@/assets/icons/tabler/circle-check.svg';
import falseLashes from '@/assets/icons/iconoven/false-lashes.svg';
import eyebrow from '@/assets/icons/iconoven/eyebrow.svg';
import waxingStrip from '@/assets/icons/iconoven/waxing-strip.svg';
import WhatsAppIcon from '@/components/ui/icons';
import { luxeBeautyBookingUrl } from '@/config/contact';
import { hostGrotesk } from '@/styles/fonts';
import { serviceCards } from './services.content';
import './services.css';

const serviceIcons = [falseLashes, eyebrow, waxingStrip] as const;

function ServiceIcon({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  return (
    <Image
      src={serviceIcons[index]}
      alt=""
      width={28}
      height={28}
      className={className}
      aria-hidden="true"
    />
  );
}
export function Services() {
  return (
    <section
      id="servicos"
      className={`services section ${hostGrotesk.variable}`}
      aria-labelledby="benefits-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <ServiceIcon index={0} className="services-beauty-icon" />
              CUIDADO EM CADA DETALHE
            </p>
            <h2 id="benefits-title">
              <span className="services-heading-main">Sua beleza merece</span>
              <br />
              <em>esse cuidado.</em>
            </h2>
          </div>
          <p className="services-intro">
            <span>Cílios, sobrancelhas e epilação.</span>
            <span>
              O cuidado da <strong>Luxe Beauty.</strong>
            </span>
          </p>
        </div>
        <div className="services-grid">
          {serviceCards.map(({ title, photo, photoAlt, details }, index) => (
            <article
              aria-labelledby={`service-title-${index + 1}`}
              className="service-card tw:flex tw:flex-col"
              key={title}
              data-reveal
            >
              <div className="service-card-heading">
                <div className="service-photo">
                  <Image
                    src={photo}
                    alt={photoAlt}
                    fill
                    sizes="(max-width: 767px) 420px, (max-width: 1023px) 50vw, 33vw"
                  />
                </div>
                <span className="service-card-symbol" aria-hidden="true">
                  <ServiceIcon index={index} />
                </span>
                <h3 id={`service-title-${index + 1}`}>{title}</h3>
              </div>
              <div className="service-card-body tw:flex tw:flex-1 tw:flex-col">
                {/* biome-ignore lint/a11y/noRedundantRoles: Preserve list announcements in Safari when list-style is none. */}
                <ul className="service-details" role="list">
                  {details.map((detail) => (
                    <li key={detail}>
                      <Image
                        className="service-detail-icon"
                        src={circleCheck}
                        alt=""
                        aria-hidden="true"
                        width={15}
                        height={15}
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
                <a
                  className="service-card-action tw:flex tw:items-center tw:justify-between tw:gap-3"
                  href={luxeBeautyBookingUrl()}
                  aria-label={`Agendar ${title.toLowerCase()} pelo WhatsApp`}
                >
                  Agendar horário
                  <span className="tw:grid tw:place-items-center">
                    <WhatsAppIcon size={20} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
      <svg
        className="about-section-divider"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M0 58C270 84 440 12 720 28S1180 78 1440 48V100H0Z" />
      </svg>
    </section>
  );
}
