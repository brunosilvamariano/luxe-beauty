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
        <div className="faq-heading">
          <h2 id="faq-title">
            Antes de agendar,{' '}
            <em>
              vamos <span className="heading-highlight">conversar.</span>
            </em>
          </h2>
          <p>
            Conheça os serviços da Luxe Beauty e tire suas dúvidas com a Janice
            antes de escolher seu cuidado.
          </p>
        </div>
        <a
          className="button primary faq-cta booking-cta"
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
          <details key={id} name="questions">
            <summary>
              <span className="faq-number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{q}</h3>
              <span className="faq-toggle" aria-hidden="true">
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
