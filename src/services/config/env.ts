const cleanDigits = (value?: string) => {
  const digits = (value ?? '').replace(/\D/g, '');
  // Rejects empty values and obvious placeholders such as 10000000000.
  return digits.length >= 8 && !/^10{7,}$/.test(digits) ? digits : undefined;
};
const cleanEmail = (value?: string) => {
  const email = (value ?? '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !email.endsWith('@example.org') ? email : undefined;
};

/** Site settings. Only VITE_* values are exposed to the browser; set them in .env or your host. */
export const env = {
  /** Public address of the site, no trailing slash. Change it when a custom domain is connected. */
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://abdurrahman-intern.github.io/zadu-darain').replace(/\/+$/, ''),
  /** International digits only, no "+". Leave unset until the real number is known: the buttons stay hidden. */
  whatsappNumber: cleanDigits(import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined),
  /** Official academy email. Leave unset until it is known: the email actions stay hidden. */
  contactEmail: cleanEmail(import.meta.env.VITE_CONTACT_EMAIL as string | undefined),
  /** Optional. The phone row on the contact page is hidden until a real number is set. */
  contactPhone: import.meta.env.VITE_CONTACT_PHONE as string | undefined,
  /** Optional. Support hours are hidden until real hours are set. */
  supportHours: import.meta.env.VITE_SUPPORT_HOURS as string | undefined,
  /** A YouTube link or an .mp4 URL. Leave unset to show the "coming soon" note instead of a player. */
  introVideoUrl: ((import.meta.env.VITE_INTRO_VIDEO_URL as string | undefined) ?? 'https://www.youtube.com/embed/uNk6VZY1_n0') as string | null,
} as const;
