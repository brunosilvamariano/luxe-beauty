import Image from 'next/image';
import circleCheck from '@/assets/icons/tabler/circle-check.svg';
import WhatsAppIcon, {
  Sparkles,
  Eye,
  ScanFace,
  Feather,
} from '@/components/ui/icons';
import { luxeBeautyBookingUrl } from '@/config/contact';
import { hostGrotesk } from '@/styles/fonts';
import { serviceCards } from './services.content';
import './services.css';

const serviceIcons = [Eye, ScanFace, Feather] as const;

function ServiceIcon({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  const Icon = serviceIcons[index];
  return <Icon size={28} className={className} />;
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
          <div className="services-heading">
            <p className="eyebrow services-label">
              <Sparkles size={21} /> Serviços
            </p>
            <h2 id="benefits-title">
              <span className="services-heading-main">
                Sua <span className="heading-highlight">beleza</span> merece
              </span>{' '}
              <em>esse cuidado.</em>
            </h2>
          </div>
          <p className="services-intro">
            <span>Cílios, sobrancelhas e epilação em Joinville.</span>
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
                  className="service-card-action booking-cta tw:flex tw:items-center tw:justify-between tw:gap-3"
                  href={luxeBeautyBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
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
    </section>
  );
}
