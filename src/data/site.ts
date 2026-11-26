import type { LocalizedText } from '../i18n/types';

/**
 * Global site configuration — single source of truth for brand contact
 * details. Replace the placeholder phone number / email before launching.
 */
export const site = {
  name: 'KSMileStudio',
  legalName: 'KSMileStudio Health Tourism & Medical Concierge',
  url: 'https://ksmilestudio.com',
  /** WhatsApp number in international format, digits only (no `+`). */
  whatsappNumber: '905551234567',
  email: 'concierge@ksmilestudio.com',
  phoneDisplay: '+90 212 000 00 00',
  phoneHref: '+902120000000',
  location: {
    en: 'Istanbul · Antalya, Türkiye',
    tr: 'İstanbul · Antalya, Türkiye',
  } satisfies LocalizedText,
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
  },
} as const;

/**
 * Build a wa.me deep link with a pre-filled, URL-encoded message.
 * Message text is localized by the caller.
 */
export function waLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
