import Image from 'next/image';
import beautyIcon from '@/assets/icons/iconoven/false-lashes.svg';
import { Plus } from '@/components/ui/icons';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();
import { faqItems } from './faq.content';

function BookingAnswer({ text }: { text: string }) {
  const label = 'WhatsApp';
  const start = text.indexOf(label);
  if (start === -1) return text;

  return (
    <>
      {text.slice(0, start)}
      <a
        className="faq-whatsapp-link"
        href={contactUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar com a Janice pelo WhatsApp (abre em nova aba)"
      >
        {label}
      </a>
      {text.slice(start + label.length)}
    </>
  );
}

export function Faq() {
  return (
    <section
      id="duvidas"
      className="faq section wrap"
      aria-labelledby="faq-title"
    >
      <div className="faq-intro" data-reveal>
        <p className="eyebrow">
          <Image
            src={beautyIcon}
            width={24}
            height={24}
            alt=""
            aria-hidden="true"
            className="faq-beauty-icon"
          />
          DÚVIDAS · LUXE BEAUTY
        </p>
        <h2 id="faq-title">
          Antes de agendar,
          <br />
          <em>vamos conversar.</em>
        </h2>
        <p>
          Conheça os serviços da Luxe Beauty e tire suas dúvidas com a Janice
          antes de escolher seu cuidado.
        </p>
        <a
          className="button primary faq-cta"
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Janice pelo WhatsApp (abre em nova aba)"
        >
          Falar com a Janice{' '}
          <span>
            <WhatsAppIcon size={18} />
          </span>
        </a>
      </div>
      <div className="faq-list" data-reveal>
        {faqItems.map(({ question: q, answer: a, id, href, linkLabel }, i) => (
          <details key={id} name="questions" open={i === 0}>
            <summary>
              {q}
              <span>
                <Plus size={18} />
              </span>
            </summary>
            <div className="faq-answer">
              <p>{id === 'agendamento' ? <BookingAnswer text={a} /> : a}</p>
              {href && linkLabel ? (
                <a
                  className="faq-answer-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${linkLabel} (abre em nova aba)`}
                >
                  {linkLabel}
                </a>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

import './faq.css';
