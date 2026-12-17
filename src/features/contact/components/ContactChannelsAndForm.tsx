import { useTranslation } from 'react-i18next';
import {
  MessageCircle,
  Mail,
  Phone,
  Clock,
  Globe,
  ArrowRight,
  Send,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { InquiryForm } from '@/features/inquiries/components/InquiryForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';

export function ContactChannelsAndForm() {
  const { t } = useTranslation();

  const whatsappHref = buildWhatsAppUrl(
    t('inquiry.whatsappGreeting', 'Assalamu Alaikum! I would like to ask about courses and enrollment.')
  );

  const phoneRaw = brand.phone;
  const phoneTelHref = phoneRaw ? `tel:${phoneRaw.replace(/[^\d+]/g, '')}` : '';

  return (
    <section
      id="inquiry-section"
      aria-label={t('contact.channels.sectionLabel', 'Contact details and inquiry form')}
      className="relative overflow-hidden bg-[#FDF1F5] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-10">
          {/* Left Column: Get in Touch */}
          <Card className="relative overflow-hidden rounded-3xl border border-[#F0C7D6] bg-[#FBE3EB] p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#541A33] sm:text-3xl">
                {t('contact.channels.heading', 'Get in Touch')}
              </h2>
              <p className="mt-1.5 text-sm text-[#7A3354]">
                {t('contact.channels.subheading', 'Choose your preferred way to reach us')}
              </p>
            </div>

            <ul className="mt-6 divide-y divide-[#F0CFDB]">
              {/* WhatsApp Support */}
              <li className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#3F1829]">
                      {t('contact.whatsappTitle', 'WhatsApp Support')}
                    </p>
                    <p className="text-xs text-[#7A3354]">
                      {t('contact.whatsappText', 'Chat with our team directly')}
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#722546] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#541A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#722546]"
                >
                  <span>{t('contact.channels.chatNow', 'Chat Now')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </a>
              </li>

              {/* Email Address */}
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#722546] text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#3F1829]">
                    {t('contact.emailTitle', 'Email Address')}
                  </p>
                  <a
                    href={`mailto:${brand.email}`}
                    className="text-sm text-[#6B2545] underline-offset-2 hover:text-[#541A33] hover:underline"
                  >
                    {brand.email}
                  </a>
                </div>
              </li>

              {/* Phone Number (shown only when a real number is configured) */}
              {phoneRaw && (
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#722546] text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#3F1829]">
                    {t('contact.channels.callUs', 'Call Us')}
                  </p>
                  <a
                    href={phoneTelHref}
                    className="text-sm text-[#6B2545] hover:text-[#541A33]"
                  >
                    {phoneRaw}
                  </a>
                </div>
              </li>

              )}

              {/* Learning Support Hours (shown only when real hours are configured) */}
              {brand.supportHours && (
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#722546] text-white">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#3F1829]">
                    {t('contact.channels.hoursLabel', 'Learning Support Hours')}
                  </p>
                  <p className="text-sm text-[#6B2545]">
                    {brand.supportHours}
                  </p>
                </div>
              </li>

              )}

              {/* Available Languages */}
              <li className="flex items-start gap-3.5 pt-4 pb-1">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#722546] text-white">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#3F1829]">
                    {t('contact.channels.languagesLabel', 'Available Languages')}
                  </p>
                  <p className="text-sm text-[#6B2545]">
                    {t('contact.channels.languagesValue', 'English, Arabic, Pashto, Dari')}
                  </p>
                </div>
              </li>
            </ul>

            {/* Subtle warm mosque silhouette accent at bottom */}
            <svg
              aria-hidden="true"
              className="pointer-events-none mt-6 h-14 w-full text-[#E8B4C8]/60"
              viewBox="0 0 400 60"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0,60 L0,42 Q20,25 40,42 L40,60 Z M55,60 L55,34 Q75,10 95,34 L95,60 Z M105,60 L105,22 Q135,-8 165,22 L165,60 Z M180,60 L180,38 Q195,22 210,38 L210,60 Z M240,60 L240,36 Q258,16 276,36 L276,60 Z M295,60 L295,26 Q320,2 345,26 L345,60 Z M355,60 L355,40 Q378,24 400,40 L400,60 Z" />
            </svg>
          </Card>

          {/* Right Column: Send Us a Message */}
          <Card className="rounded-3xl border border-[#F0C7D6] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBE0E9] text-[#722546]">
                <Send className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#541A33] sm:text-3xl">
                  {t('contact.form.heading', 'Send Us a Message')}
                </h2>
                <p className="mt-1 text-sm text-[#7A3354]">
                  {t('contact.form.subheading', "We'll get back to you as soon as possible.")}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <InquiryForm />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}