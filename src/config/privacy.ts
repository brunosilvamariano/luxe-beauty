import { contact, whatsappUrl } from './contact';

export const privacy = {
  controller: 'Luxe Beauty — Janice',
  contactDisplay: contact.whatsappDisplay,
  contactUrl: whatsappUrl('privacidade e proteção dos meus dados pessoais'),
  version: '2026-12-27.2',
  updatedAt: '27 de dezembro de 2026',
  storageKey: 'luxe-beauty-consent-v1',
  retentionDays: 180,
} as const;
