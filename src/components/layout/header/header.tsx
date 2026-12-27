import { Brand } from '@/components/layout/header/brand';
import { hostGrotesk } from '@/styles/fonts';
import { luxeBeautyBookingUrl } from '@/config/contact';
import './header.css';

const navigation = [
  { href: '/#inicio', label: 'Início' },
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#avaliacoes', label: 'Avaliações' },
  { href: '/#duvidas', label: 'Dúvidas' },
  { href: '/#contato', label: 'Contato' },
];

export function Header() {
  return (
    <header className={`header luxe-header ${hostGrotesk.variable}`}>
      <div className="luxe-header-inner tw:flex tw:items-center tw:justify-between">
        <Brand />
        <nav className="luxe-docked-nav" aria-label="Navegação das seções">
          {navigation
            .filter(({ href }) => href !== '/#inicio')
            .map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
        </nav>
        <button
          type="button"
          className="menu-toggle luxe-menu-toggle"
          aria-label="Abrir menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span />
          <span />
        </button>
        <nav
          id="mobile-menu"
          className="mobile-menu luxe-menu"
          aria-label="Navegação principal"
          inert
        >
          {navigation.map(({ href, label }, index) => (
            <a key={href} href={href}>
              {label}
              <span aria-hidden="true">(0{index + 1})</span>
            </a>
          ))}
          <a className="luxe-menu-booking" href={luxeBeautyBookingUrl()}>
            Agendar horário<span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
