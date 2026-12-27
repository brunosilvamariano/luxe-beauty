import Image from 'next/image';
import beautyIcon from '@/assets/icons/iconoven/false-lashes.svg';
import WhatsAppIcon from '@/components/ui/icons';
import { contact, luxeBeautyBookingUrl } from '@/config/contact';
const contactUrl = luxeBeautyBookingUrl();
import ParallaxImage from '@/components/ui/parallax-image';
import lashesPhoto from '@/assets/images/pages/home/hero/trabalho-4.webp';
import browsPhoto from '@/assets/images/pages/home/hero/trabalho-3.webp';
import beautyPhoto from '@/assets/images/pages/home/hero/trabalho-6-normal.webp';
import { contactContent } from './contact.content';

const contactPhotos = [
  { name: 'lashes', image: lashesPhoto },
  { name: 'brows', image: browsPhoto },
  { name: 'beauty', image: beautyPhoto },
] as const;

export function Contact() {
  return (
    <section
      id="contato"
      className="contact contact-centered shell"
      aria-labelledby="contact-title"
    >
      <div className="contact-photos" aria-hidden="true">
        {contactPhotos.map(({ name, image }) => (
          <div className={`contact-photo contact-photo--${name}`} key={name}>
            <ParallaxImage src={image} alt="" speed={0.025} />
          </div>
        ))}
      </div>
      <div className="contact-centered-inner" data-reveal>
        <p className="contact-badge">
          <Image
            src={beautyIcon}
            width={22}
            height={22}
            alt=""
            aria-hidden="true"
          />
          Luxe Beauty · Janice
        </p>
        <h2 id="contact-title">
          {contactContent.title}
          <br />
          <em>{contactContent.accent}</em>
          <span className="contact-period">.</span>
        </h2>
        <p className="contact-lead">
          {contactContent.description}
          <br className="desktop-break" /> {contactContent.guidance}
        </p>
        <div className="contact-actions">
          <a
            className="button light booking-cta"
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Agendar com a Janice pelo WhatsApp (abre em nova aba)"
          >
            Agendar com a Janice{' '}
            <span>
              <WhatsAppIcon size={18} />
            </span>
          </a>
          <a
            className="contact-secondary"
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Como chegar à Luxe Beauty no Google Maps (abre em nova aba)"
          >
            Como chegar
          </a>
        </div>
        <a
          className="contact-location"
          href={contact.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Endereço da Luxe Beauty no Google Maps (abre em nova aba)"
        >
          <span>
            {contact.address.street} · {contact.address.neighborhood}
          </span>
          <span>
            {contact.address.city}, {contact.address.state} · CEP{' '}
            {contact.address.postalCode}
          </span>
        </a>
      </div>
    </section>
  );
}

import './contact.css';
