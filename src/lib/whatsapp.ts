import { brand } from '@/services/config/brand';

/**
 * Builds a wa.me link, or returns null when no real WhatsApp number is configured.
 * Every caller must hide its WhatsApp action when this returns null.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  if (!brand.whatsappNumber) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${brand.whatsappNumber}${query}`;
}
