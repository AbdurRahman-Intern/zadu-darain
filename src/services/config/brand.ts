import { env } from './env';

/**
 * Single source of truth for the academy identity.
 * The academy name is not final: change `name` here (and replace the logo
 * mark in components/layout/BrandLogo.tsx) and the whole site follows,
 * because translated text uses the {{brand}} placeholder instead of the name.
 */
export const brand = {
  name: 'Zadud Darain Academy',
  email: env.contactEmail,
  phone: env.contactPhone,
  supportHours: env.supportHours,
  whatsappNumber: env.whatsappNumber,
  siteUrl: env.siteUrl,
} as const;
