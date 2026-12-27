'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Brand } from '@/components/layout/header/brand';
import { hostGrotesk } from '@/styles/fonts';
import { contact, luxeBeautyBookingUrl } from '@/config/contact';
import { Phone } from '@/components/ui/icons';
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
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const closeMenu = useCallback(() => {
    if (menu.current?.contains(document.activeElement)) toggle.current?.focus();
    setOpen(false);
  }, []);

  useEffect(() => {
    const element = header.current;
    element?.addEventListener('close-menu', closeMenu);
    return () => element?.removeEventListener('close-menu', closeMenu);
  }, [closeMenu]);

  useEffect(() => {
    if (!open) return;
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        closeMenu();
    };
    document.addEventListener('keydown', keyboard);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', keyboard);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open, closeMenu]);

  return (
    <header
      ref={header}
      className={`header luxe-header ${hostGrotesk.variable}`}
    >
      <div
        className={`luxe-header-inner tw:flex tw:items-center tw:justify-between${open ? ' menu-open' : ''}`}
      >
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
        <a
          className="luxe-header-contact"
          href={luxeBeautyBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Agendar com a Janice pelo WhatsApp: ${contact.whatsappDisplay}`}
        >
          <Phone size={20} />
          <span className="luxe-header-contact-copy">
            <span className="luxe-header-contact-label">Agendar horário</span>
            <strong>{contact.whatsappDisplay}</strong>
          </span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle luxe-menu-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <nav
          ref={menu}
          id="mobile-menu"
          className="mobile-menu luxe-menu"
          aria-label="Navegação principal"
          inert={!open}
        >
          {navigation.map(({ href, label }, index) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
              <span aria-hidden="true">(0{index + 1})</span>
            </a>
          ))}
          <a
            className="luxe-menu-booking"
            href={luxeBeautyBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Agendar horário<span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
