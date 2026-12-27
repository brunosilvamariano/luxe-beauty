'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import WhatsAppIcon from '@/components/ui/icons';
import { luxeBeautyBookingUrl } from '@/config/contact';
import { contactContent, contactPhotos } from './contact.content';
import './contact.css';

export function Contact() {
  const gallery = useRef<HTMLElement>(null);

  useEffect(() => {
    const viewport = gallery.current;
    const group = viewport?.querySelector<HTMLElement>(
      '.contact-gallery-group',
    );
    if (!viewport || !group) return;

    const measure = () => {
      const distance = group.getBoundingClientRect().width;
      const speed = viewport.clientWidth * 0.08;
      if (distance > 0 && speed > 0) {
        viewport.style.setProperty(
          '--contact-loop-duration',
          `${distance / speed}s`,
        );
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(group);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contato"
      className="contact-final"
      aria-labelledby="contact-title"
    >
      <div className="contact-final-intro wrap" data-reveal>
        <p className="contact-final-label">
          <span aria-hidden="true" />
          Agende seu horário
        </p>
        <h2 id="contact-title">
          {contactContent.title} <em>{contactContent.accent}.</em>
        </h2>
        <p className="contact-final-description">{contactContent.guidance}</p>
      </div>
      <section
        className="contact-gallery"
        ref={gallery}
        aria-label="Trabalhos reais da Luxe Beauty"
      >
        {[false, true].map((bottom) => (
          <svg
            key={String(bottom)}
            className={`contact-gallery-mask${bottom ? ' contact-gallery-mask--bottom' : ''}`}
            viewBox="0 0 1000 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M0 0H1000V21Q500 107 0 21Z" />
          </svg>
        ))}
        <div className="contact-gallery-track">
          {[0, 1].map((group) => (
            <div
              className="contact-gallery-group"
              key={group}
              aria-hidden={group === 1 || undefined}
            >
              {[0, 1].map((copy) =>
                contactPhotos.map(({ image, alt }) => (
                  <figure
                    className="contact-gallery-photo"
                    key={`${copy}-${image.src}`}
                    aria-hidden={copy === 1 || undefined}
                  >
                    <Image
                      src={image}
                      alt={group === 0 && copy === 0 ? alt : ''}
                      fill
                      sizes="(max-width: 767px) 150px, (max-width: 991px) 240px, 357px"
                    />
                  </figure>
                )),
              )}
            </div>
          ))}
        </div>
      </section>
      <div className="contact-final-actions">
        <a
          className="booking-cta"
          href={luxeBeautyBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar com a Janice pelo WhatsApp (abre em nova aba)"
        >
          Agendar com a Janice{' '}
          <span>
            <WhatsAppIcon size={18} />
          </span>
        </a>
      </div>
      <label
        className="contact-motion-control"
        title="Pausar movimento das fotos"
      >
        <input
          className="contact-motion-pause"
          type="checkbox"
          aria-label="Pausar movimento das fotos"
        />
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 2v8M9 2v8" stroke="currentColor" strokeWidth="2" />
        </svg>
      </label>
    </section>
  );
}
