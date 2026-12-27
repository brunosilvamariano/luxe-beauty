import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/icons';
import clarideiasLogo from '@/assets/images/shared/clarideias/clarideias-logo.png';
import { Brand } from '@/components/layout/header/brand';
import { contact, whatsappUrl } from '@/config/contact';
import { PrivacyPreferences } from '@/components/analytics/consent';
import { PrivacyPolicyLink } from '@/components/analytics/privacy-policy';
import './footer.css';

const contactUrl = whatsappUrl();
const navigation = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#sobre', label: 'Sobre a Janice' },
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#avaliacoes', label: 'Avaliações' },
  { href: '/#duvidas', label: 'Dúvidas' },
];

export function Footer() {
  return (
    <footer className="site-footer" id="rodape">
      <h2 id="footer-title" className="tw:sr-only">
        Informações e contato da Janice — Luxe Beauty
      </h2>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Cílios, sobrancelhas e epilação.
              <br />O cuidado da Janice em cada detalhe.
            </p>
          </div>
          <nav className="footer-col" aria-label="Navegação do rodapé">
            <h3>Navegar</h3>
            {navigation.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-col footer-contact">
            <h3>Contato</h3>
            <a
              className="footer-phone"
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar com a Janice pelo WhatsApp (abre em nova aba)"
            >
              {contact.whatsappDisplay}
            </a>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Como chegar à Luxe Beauty (abre em nova aba)"
            >
              <span>
                {contact.address.street}
                <br />
                {contact.address.neighborhood} · {contact.address.city},{' '}
                {contact.address.state}
                <br />
                CEP {contact.address.postalCode}
              </span>
            </a>
          </div>
          <nav
            className="footer-col footer-socials"
            aria-label="Redes sociais da Luxe Beauty"
          >
            <h3>Redes</h3>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
              <ArrowUpRight size={16} />
            </a>
            <a href={contactUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
        <div className="footer-word" aria-hidden="true">
          <span>Luxe Beauty.</span>
        </div>
        <div className="footer-base">
          <div className="footer-meta">
            <span>
              © {new Date().getFullYear()} Luxe Beauty. Feito com intenção.
            </span>
            <div className="footer-privacy tw:flex tw:flex-wrap tw:gap-x-4">
              <PrivacyPolicyLink />
              <PrivacyPreferences />
            </div>
          </div>
          <a
            className="footer-developer"
            href="https://www.clarideias.com.br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="developer-logo" aria-hidden="true">
              <Image
                src={clarideiasLogo}
                alt=""
                width={30}
                height={30}
                sizes="30px"
              />
            </span>
            <span>
              Desenvolvido por <strong>Clarideias</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
