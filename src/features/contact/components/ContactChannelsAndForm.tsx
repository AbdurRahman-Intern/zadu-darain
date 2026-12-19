import { useTranslation } from 'react-i18next';
import { Phone, Clock, Globe, ArrowRight, Send } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { InquiryForm } from '@/features/inquiries/components/InquiryForm';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';
import { WhatsAppIcon, EmailIcon } from '@/components/ui/BrandIcons';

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
      className="relative overflow-hidden bg-[#FAF8F1] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-10">
          {/* Left Column: Get in Touch */}
          <Card className="relative overflow-hidden rounded-3xl border border-[#DCE8DB] bg-[#F5F0E4] p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#234C3A] sm:text-3xl">
                {t('contact.channels.heading', 'Get in Touch')}
              </h2>
              <p className="mt-1.5 text-sm text-[#3F6B55]">
                {t('contact.channels.subheading', 'Choose your preferred way to reach us')}
              </p>
            </div>

            <ul className="mt-6 divide-y divide-[#DCE8DB]">
              {/* WhatsApp Support (hidden until a real number is configured) */}
              {whatsappHref && (
              <li className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                    <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#1B3A2E]">
                      {t('contact.whatsappTitle', 'WhatsApp Support')}
                    </p>
                    <p className="text-xs text-[#3F6B55]">
                      {t('contact.whatsappText', 'Chat with our team directly')}
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2F5E48] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#234C3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5E48]"
                >
                  <span>{t('contact.channels.chatNow', 'Chat Now')}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </a>
              </li>
              )}

              {/* Email (hidden until a real address is configured) */}
              {brand.email && (
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F5E48] text-white">
                  <EmailIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3A2E]">
                    {t('contact.emailTitle', 'Email Address')}
                  </p>
                  <a
                    href={`mailto:${brand.email}`}
                    className="text-sm text-[#2F5E48] underline-offset-2 hover:text-[#234C3A] hover:underline"
                  >
                    {brand.email}
                  </a>
                </div>
              </li>
              )}

              {/* Phone Number (shown only when a real number is configured) */}
              {phoneRaw && (
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F5E48] text-white">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3A2E]">
                    {t('contact.channels.callUs', 'Call Us')}
                  </p>
                  <a
                    href={phoneTelHref}
                    className="text-sm text-[#2F5E48] hover:text-[#234C3A]"
                  >
                    {phoneRaw}
                  </a>
                </div>
              </li>

              )}

              {/* Learning Support Hours (shown only when real hours are configured) */}
              {brand.supportHours && (
              <li className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F5E48] text-white">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3A2E]">
                    {t('contact.channels.hoursLabel', 'Learning Support Hours')}
                  </p>
                  <p className="text-sm text-[#2F5E48]">
                    {brand.supportHours}
                  </p>
                </div>
              </li>

              )}

              {/* Available Languages */}
              <li className="flex items-start gap-3.5 pt-4 pb-1">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F5E48] text-white">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1B3A2E]">
                    {t('contact.channels.languagesLabel', 'Available Languages')}
                  </p>
                  <p className="text-sm text-[#2F5E48]">
                    {t('contact.channels.languagesValue', 'English, Arabic, Pashto, Dari')}
                  </p>
                </div>
              </li>
            </ul>

            {/* Subtle warm mosque silhouette accent at bottom */}
            <svg
              aria-hidden="true"
              className="pointer-events-none mt-6 h-14 w-full text-[#C1DBCF]/60"
              viewBox="0 0 400 60"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0,60 L0,42 Q20,25 40,42 L40,60 Z M55,60 L55,34 Q75,10 95,34 L95,60 Z M105,60 L105,22 Q135,-8 165,22 L165,60 Z M180,60 L180,38 Q195,22 210,38 L210,60 Z M240,60 L240,36 Q258,16 276,36 L276,60 Z M295,60 L295,26 Q320,2 345,26 L345,60 Z M355,60 L355,40 Q378,24 400,40 L400,60 Z" />
            </svg>
          </Card>

          {/* Right Column: Send Us a Message */}
          <Card className="rounded-3xl border border-[#DCE8DB] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F0E4] text-[#2F5E48]">
                <Send className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#234C3A] sm:text-3xl">
                  {t('contact.form.heading', 'Send Us a Message')}
                </h2>
                <p className="mt-1 text-sm text-[#3F6B55]">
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