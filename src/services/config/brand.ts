import { env } from './env';

/**
 * Single source of truth for the academy identity.
 * The academy name is not final: change `name` here (and replace the logo
 * mark in components/layout/BrandLogo.tsx) and the whole site follows,
 * because translated text uses the {{brand}} placeholder instead of the name.
 */
export const brand = {
  name: 'Zadud Darain Academy',
  /** undefined until a real address is configured (VITE_CONTACT_EMAIL). */
  email: env.contactEmail,
  hasEmail: Boolean(env.contactEmail),
  phone: env.contactPhone,
  supportHours: env.supportHours,
  /** undefined until a real number is configured (VITE_WHATSAPP_NUMBER). */
  whatsappNumber: env.whatsappNumber,
  hasWhatsApp: Boolean(env.whatsappNumber),
  siteUrl: env.siteUrl,
} as const;
