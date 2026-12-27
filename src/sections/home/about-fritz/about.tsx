import Image from 'next/image';
import beautyIcon from '@/assets/icons/iconoven/false-lashes.svg';
import circleCheck from '@/assets/icons/tabler/circle-check.svg';
import aboutPortrait from '@/assets/images/pages/home/about-fritz/luxe-beauty-retrato-refinado.png';
import WhatsAppIcon from '@/components/ui/icons';
import { contact, whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();

export function About() {
  return (
    <section
      id="sobre"
      className="about section wrap editorial-about"
      aria-labelledby="about-title"
    >
      <span
        id="sobre-a-luxe-beauty"
        className="reference-anchor"
        aria-hidden="true"
      />
      <div className="about-portrait">
        <div className="about-stage">
          <span className="about-panel" aria-hidden="true" />
          <div className="about-person">
            <Image
              src={aboutPortrait}
              alt="Janice, da Luxe Beauty, sorrindo com uniforme branco"
              fill
              sizes="(max-width: 767px) 90vw, 40vw"
            />
          </div>
          <nav className="about-socials" aria-label="Redes sociais">
            <a
              href={contact.instagram}
              aria-label="Instagram da Luxe Beauty (abre em nova aba)"
              target="_blank"
              rel="noopener noreferrer"
              className="about-instagram"
            >
              <span className="tw:sr-only">Instagram</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient
                    id="about-instagram-gradient"
                    x1="0"
                    y1="1"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#c13584" />
                    <stop offset="38%" stopColor="#e1306c" />
                    <stop offset="65%" stopColor="#d62976" />
                    <stop offset="100%" stopColor="#962fbf" />
                  </linearGradient>
                </defs>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r=".8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a
              href={contactUrl}
              aria-label="WhatsApp da Luxe Beauty (abre em nova aba)"
              target="_blank"
              rel="noopener noreferrer"
              className="about-whatsapp"
            >
              <WhatsAppIcon size={18} />
            </a>
          </nav>
          <svg
            className="about-squiggle about-squiggle-mobile"
            viewBox="0 0 86 74"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="sq-spark"
              d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"
            />
            <path
              className="sq-line"
              d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"
            />
            <path
              className="sq-head"
              d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"
            />
          </svg>
        </div>
      </div>
      <div className="about-copy" data-reveal>
        <p className="eyebrow">
          <Image
            src={beautyIcon}
            width={24}
            height={24}
            alt=""
            aria-hidden="true"
            className="about-beauty-icon"
          />
          SOBRE A LUXE BEAUTY
        </p>
        <h2 id="about-title">
          Prazer, sou <span className="heading-highlight">Janice.</span> Beleza{' '}
          <em>em cada detalhe.</em>
        </h2>
        <div className="about-lead">
          <svg
            className="about-squiggle"
            viewBox="0 0 86 74"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="sq-spark"
              d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"
            />
            <path
              className="sq-line"
              d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"
            />
            <path
              className="sq-head"
              d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"
            />
          </svg>
          <p className="lead">
            Sou Janice, da <strong>Luxe Beauty</strong>. Meu trabalho é cuidar
            de cílios, sobrancelhas e epilação com cera, valorizando sua beleza.
          </p>
        </div>
        <p>
          Conheça os serviços, converse sobre o resultado que você deseja e tire
          suas dúvidas antes de agendar. Um momento para valorizar seu olhar e
          cuidar de você.
        </p>
        <div className="about-values">
          <span>
            <Image
              src={circleCheck}
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
            />{' '}
            Cuidado em cada detalhe
          </span>
          <span>
            <Image
              src={circleCheck}
              width={16}
              height={16}
              alt=""
              aria-hidden="true"
            />{' '}
            Contato direto com a Janice
          </span>
        </div>
        <a
          className="button primary about-cta booking-cta"
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar horário na Luxe Beauty pelo WhatsApp (abre em nova aba)"
        >
          Agendar meu horário{' '}
          <span>
            <WhatsAppIcon size={18} />
          </span>
        </a>
      </div>
    </section>
  );
}

import './about.css';
