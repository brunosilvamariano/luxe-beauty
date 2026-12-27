'use client';

import { useEffect, useRef, useState } from 'react';
import { trackingAvailable } from '@/config/tracking';
import { privacy } from '@/config/privacy';
import {
  startTracking,
  stopTracking,
  trackContact,
  type Consent,
} from './tracking-runtime';
import {
  availableConsent,
  allowedConsent,
  denied,
  parseConsent,
  serializeConsent,
} from './consent-preferences';
import { PrivacyPolicy, PrivacyPolicyLink } from './privacy-policy';
import './consent.css';

function readConsent() {
  try {
    return parseConsent(localStorage.getItem(privacy.storageKey));
  } catch {
    return null;
  }
}

export function ConsentManager() {
  const panel = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [choice, setChoice] = useState<Consent>(denied);
  const [saved, setSaved] = useState<Consent | null>(null);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    const previous = readConsent();
    setSaved(previous);
    setChoice(previous || denied);
    setOpen(!previous);
    if (previous && trackingAvailable) startTracking(previous);
    const show = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setCustomize(true);
      setOpen(true);
    };
    const sync = (event: StorageEvent) => {
      if (event.key === privacy.storageKey || event.key === null) {
        stopTracking();
        window.location.reload();
      }
    };
    window.addEventListener('luxe-beauty:privacy', show);
    window.addEventListener('storage', sync);
    document.addEventListener('click', trackContact);
    return () => {
      window.removeEventListener('luxe-beauty:privacy', show);
      window.removeEventListener('storage', sync);
      document.removeEventListener('click', trackContact);
    };
  }, []);
  useEffect(() => {
    if (open && customize)
      panel.current
        ?.querySelector<HTMLElement>('input:not([disabled]), .consent-save')
        ?.focus({ preventScroll: true });
  }, [open, customize]);
  function save(next: Consent) {
    const allowed = allowedConsent(next);
    let persisted = false;
    try {
      localStorage.setItem(privacy.storageKey, serializeConsent(allowed));
      persisted = true;
    } catch {
      stopTracking();
      setNotice(
        'Não foi possível guardar sua escolha. Os opcionais permanecerão bloqueados nesta visita.',
      );
    }
    setChoice(persisted ? allowed : denied);
    setOpen(false);
    returnFocus.current?.focus({ preventScroll: true });
    if (!persisted) return;
    if (
      saved &&
      (saved.analytics !== allowed.analytics ||
        saved.marketing !== allowed.marketing)
    ) {
      stopTracking();
      window.location.reload();
      return;
    }
    setSaved(allowed);
    if (trackingAvailable) startTracking(allowed);
  }
  return (
    <>
      <PrivacyPolicy />
      <span className="tw:sr-only" role="status">
        {notice}
      </span>
      {open && (
        <section
          ref={panel}
          className="consent-panel"
          aria-labelledby="consent-title"
          aria-describedby="consent-description"
        >
          <p className="consent-eyebrow">SUAS ESCOLHAS IMPORTAM</p>
          <h2 id="consent-title">Cookies e privacidade</h2>
          <p id="consent-description">
            {trackingAvailable
              ? 'Você escolhe se permite estatísticas de navegação e medição de anúncios. Recusar os opcionais não impede o uso do site.'
              : 'Neste momento, usamos apenas o armazenamento necessário. As ferramentas opcionais estão desativadas; você pode revisar as categorias antes de confirmar sua preferência.'}
          </p>
          <PrivacyPolicyLink />
          {customize && (
            <div className="consent-options">
              <p className="consent-essential">
                <strong>Necessários</strong>
                <span>
                  Sempre ativos para operação e registro da sua escolha.
                </span>
              </p>
              <label
                className={
                  !availableConsent.analytics
                    ? 'consent-unavailable'
                    : undefined
                }
              >
                <input
                  type="checkbox"
                  checked={choice.analytics}
                  disabled={!availableConsent.analytics}
                  onChange={(event) =>
                    setChoice({ ...choice, analytics: event.target.checked })
                  }
                />
                <span>
                  Estatísticas de navegação
                  {!availableConsent.analytics && (
                    <small>Não utilizadas neste site.</small>
                  )}
                </span>
              </label>
              <label
                className={
                  !availableConsent.marketing
                    ? 'consent-unavailable'
                    : undefined
                }
              >
                <input
                  type="checkbox"
                  checked={choice.marketing}
                  disabled={!availableConsent.marketing}
                  onChange={(event) =>
                    setChoice({ ...choice, marketing: event.target.checked })
                  }
                />
                <span>
                  Publicidade e campanhas
                  {!availableConsent.marketing && (
                    <small>Não utilizadas neste site.</small>
                  )}
                </span>
              </label>
            </div>
          )}
          <div className="consent-actions tw:flex tw:flex-wrap tw:gap-2">
            {customize ? (
              <button
                className="consent-save"
                type="button"
                onClick={() => save(choice)}
              >
                Salvar preferências
              </button>
            ) : (
              <>
                <button type="button" onClick={() => save(availableConsent)}>
                  Aceitar
                </button>
                <button type="button" onClick={() => save(denied)}>
                  Recusar
                </button>
              </>
            )}
          </div>
          {!customize && (
            <button
              className="consent-customize"
              type="button"
              onClick={() => setCustomize(true)}
            >
              Personalizar
            </button>
          )}
          {customize && (
            <button
              className="consent-customize"
              type="button"
              onClick={() => setCustomize(false)}
            >
              Voltar
            </button>
          )}
        </section>
      )}
    </>
  );
}

export function PrivacyPreferences() {
  return (
    <button
      className="privacy-preferences"
      type="button"
      onClick={() => window.dispatchEvent(new Event('luxe-beauty:privacy'))}
    >
      Preferências de cookies
    </button>
  );
}
