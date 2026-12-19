/*
 * Real brand logos (not line illustrations) for contact actions.
 * Source: react-icons (Font Awesome 6 brands, Material Design). Colours follow each brand.
 */
import type { ComponentProps } from 'react';
import { FaFacebookF, FaInstagram, FaTelegram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

type IconProps = ComponentProps<typeof FaWhatsapp>;

const hidden = { 'aria-hidden': true, focusable: false } as const;

export const WhatsAppIcon = (p: IconProps) => <FaWhatsapp {...hidden} {...p} />;
export const EmailIcon = (p: IconProps) => <MdEmail {...hidden} {...p} />;
export const FacebookIcon = (p: IconProps) => <FaFacebookF {...hidden} {...p} />;
export const InstagramIcon = (p: IconProps) => <FaInstagram {...hidden} {...p} />;
export const YouTubeIcon = (p: IconProps) => <FaYoutube {...hidden} {...p} />;
export const TelegramIcon = (p: IconProps) => <FaTelegram {...hidden} {...p} />;
