import Image from 'next/image';
import WhatsAppIcon from '@/components/ui/icons';
import { luxeBeautyBookingUrl } from '@/config/contact';
import { hostGrotesk } from '@/styles/fonts';
import { heroContent } from './hero.content';
import './hero.css';

export function Hero() {
  return (
    <section
      id="inicio"
      className={`luxe-hero ${hostGrotesk.variable}`}
      aria-labelledby="hero-title"
    >
      <div className="luxe-hero-top tw:flex tw:justify-between">
        <div className="luxe-hero-side">
          <p className="luxe-vertical">[ Cílios · Sobrancelhas · Epilação ]</p>
        </div>
        <div className="luxe-hero-copy tw:flex tw:flex-col tw:items-center tw:text-center">
          <h1 id="hero-title" className="luxe-hero-title">
            {heroContent.title}
          </h1>
          <p className="luxe-hero-description">{heroContent.description}</p>
          <a
            className="luxe-hero-booking booking-cta tw:inline-flex tw:items-center tw:justify-center"
            href={luxeBeautyBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {heroContent.cta}
            <span>
              <WhatsAppIcon size={18} />
            </span>
          </a>
        </div>
        <nav className="luxe-hero-side" aria-label="Acesso rápido">
          <div className="luxe-vertical luxe-vertical-links tw:flex">
            <a href="#servicos">Serviços /</a>
            <a
              href={luxeBeautyBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar /
            </a>
          </div>
        </nav>
      </div>
      <section className="luxe-portfolio" aria-label="Trabalhos da Luxe Beauty">
        <div
          className="luxe-portfolio-tags tw:flex tw:justify-between"
          aria-hidden="true"
        >
          <span className="luxe-work-tag">
            Sobrancelhas
            <svg
              className="luxe-tag-cursor"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M14 2 8 15 5.5 10.5 1 8Z" />
            </svg>
          </span>
          <span className="luxe-work-tag">
            Cílios
            <svg
              className="luxe-tag-cursor"
              width="20"
              height="20"
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M14 2 8 15 5.5 10.5 1 8Z" />
            </svg>
          </span>
        </div>
        <div className="luxe-photo-fan">
          {heroContent.photos.map(({ image, alt }) => (
            <figure className="luxe-work" key={image.src}>
              <div className="luxe-work-photo">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 599px) 25vw, (max-width: 991px) 22vw, 16vw"
                  quality={85}
                  loading="eager"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>
    </section>
  );
}
