import { contact, whatsappUrl } from './contact';

export const privacy = {
  controller: 'Luxe Beauty — Janice',
  contactDisplay: contact.whatsappDisplay,
  contactUrl: whatsappUrl('privacidade e proteção dos meus dados pessoais'),
  version: '2026-12-27',
  updatedAt: '27 de dezembro de 2026',
  storageKey: 'fritz-consent-v2',
  retentionDays: 180,
} as const;
