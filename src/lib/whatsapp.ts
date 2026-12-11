import { brand } from '@/services/config/brand';

/** Builds a wa.me link. The message is optional and URL-encoded. */
export function buildWhatsAppUrl(message?: string): string {
  const digits = brand.whatsappNumber.replace(/\D/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}
