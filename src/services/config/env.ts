/** Typed access to environment variables. Only VITE_* values are exposed to the browser. */
export const env = {
  apiMode: (import.meta.env.VITE_API_MODE === 'http' ? 'http' : 'mock') as 'mock' | 'http',
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:8000/api/v1',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'http://localhost:5173',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '10000000000',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? 'info@example.org',
  /** Optional. The phone row on the contact page is hidden until a real number is set. */
  contactPhone: import.meta.env.VITE_CONTACT_PHONE as string | undefined,
  /** Optional. Support hours are hidden until real hours are set. */
  supportHours: import.meta.env.VITE_SUPPORT_HOURS as string | undefined,
  introVideoUrl:  'https://www.youtube.com/embed/uNk6VZY1_n0' as string | null,
  mockDelayMs: Number(import.meta.env.VITE_MOCK_DELAY_MS ?? 450),
} as const;
