import { useId, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm, type FieldError, type UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BookOpen, Globe, Languages, Phone, User, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmailIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { courses } from '@/data';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import { languageMeta, supportedLanguages } from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';
import { inquirySchema, type InquiryFormValues } from '../schema';

const ageGroups = ['children', 'teens', 'adults'] as const;
const schedules = ['morning', 'afternoon', 'evening', 'weekend', 'flexible'] as const;

const inputClass =
  'w-full rounded-xl border border-[#CDE1D8] bg-white px-4 py-3 text-base text-[#1B3A2E] placeholder:text-[#789286] ' +
  'focus:border-[#2F5E48] focus:outline-none focus:ring-2 focus:ring-[#2F5E48]/15 aria-[invalid=true]:border-red-700';

/** Label + control + error message, wired together for screen readers. */
function Field({ label, error, children, htmlFor, errorId, icon: Icon }: { label: string; error?: FieldError; children: ReactNode; htmlFor: string; errorId: string; icon?: LucideIcon }) {
  const { t } = useTranslation();
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-[#2F5E48]">
        {label}
      </label>
      <div className="relative">
        {Icon && <Icon aria-hidden="true" className="pointer-events-none absolute start-3.5 top-3.5 z-10 size-4 text-[#789286]" />}
        {children}
      </div>
      {error?.message && (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-700">
          {t(error.message)}
        </p>
      )}
    </div>
  );
}

/** Builds the WhatsApp message. Field labels stay in English so staff can read any request. */
function buildInquiryMessage(greeting: string, values: InquiryFormValues): string {
  return [
    greeting,
    `Name: ${values.contactName}`,
    `Phone: ${values.phone}`,
    `Country: ${values.country}`,
    `Preferred language: ${values.preferredLanguage}`,
    `Age group: ${values.ageGroup}`,
    `Course: ${values.courseSlug || 'not sure yet'}`,
    `Schedule: ${values.preferredSchedule}`,
    values.message ? `Message: ${values.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function InquiryForm() {
  const { t } = useTranslation();
  const { text, language } = useLocalized();
  const baseId = useId();
  const [searchParams] = useSearchParams();

  // Allow links such as /contact?course=tajweed to preselect a course.
  const presetCourse = searchParams.get('course') ?? '';

  // A quote request from the pricing page arrives as ?plan=&students=&weekly=&duration=&currency=
  const quoteSummary = (() => {
    const plan = searchParams.get('plan');
    if (!plan || !['individual', 'sibling', 'family'].includes(plan)) return '';
    const num = (key: string) => Number(searchParams.get(key)) || '';
    return `Quote request: ${plan} plan, ${num('students')} student(s), ${num('weekly')} classes per week, ${num('duration')} minutes, preferred currency ${(searchParams.get('currency') ?? '').slice(0, 3).toUpperCase()}.`;
  })();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      contactName: '',
      phone: '',
      country: '',
      preferredLanguage: language,
      courseSlug: presetCourse,
      message: quoteSummary,
      consent: false,
    },
  });

  const greeting = t('inquiry.whatsappGreeting');

  /** After validation passes, open WhatsApp with the details filled in. */
  const sendViaWhatsApp = handleSubmit((values) => {
    const url = buildWhatsAppUrl(buildInquiryMessage(greeting, values));
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  });

  /** After validation passes, open the visitor's email app with the details filled in. */
  const sendByEmail = handleSubmit((values) => {
    const subject = encodeURIComponent(greeting);
    const body = encodeURIComponent(buildInquiryMessage(greeting, values));
    if (brand.email) window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  });

  const id = (name: string) => `${baseId}-${name}`;
  const describedBy = (name: keyof InquiryFormValues) => (errors[name] ? `${id(name)}-error` : undefined);

  /** Shared attributes for each input so labels and errors are connected. */
  const bind = (name: keyof InquiryFormValues, registration: UseFormRegisterReturn) => ({
    id: id(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': describedBy(name),
    ...registration,
  });

  const fieldProps = (name: keyof InquiryFormValues) => ({
    htmlFor: id(name),
    errorId: `${id(name)}-error`,
    error: errors[name] as FieldError | undefined,
  });

  return (
    <form
      noValidate
      onSubmit={(event) => void sendViaWhatsApp(event)}
      className="space-y-4"
    >
      <div>
        <p className="rounded-xl bg-[#F5F0E4] px-4 py-3 text-xs text-[#234C3A]">{t('inquiry.guardianNote')}</p>
      </div>

      <Field label={t('inquiry.fields.contactName')} {...fieldProps('contactName')} icon={User}>
        <input
          type="text"
          autoComplete="name"
          placeholder={t('inquiry.placeholders.contactName')}
          className={cn(inputClass, 'ps-10')}
          {...bind('contactName', register('contactName'))}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('inquiry.fields.phone')} {...fieldProps('phone')} icon={Phone}>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={t('inquiry.placeholders.phone')}
            className={cn(inputClass, 'ps-10 text-start')}
            {...bind('phone', register('phone'))}
          />
        </Field>
        <Field label={t('inquiry.fields.country')} {...fieldProps('country')} icon={Globe}>
          <input
            type="text"
            autoComplete="country-name"
            placeholder={t('inquiry.placeholders.country')}
            className={cn(inputClass, 'ps-10')}
            {...bind('country', register('country'))}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('inquiry.fields.preferredLanguage')} {...fieldProps('preferredLanguage')} icon={Languages}>
          <select className={cn(inputClass, 'ps-10')} {...bind('preferredLanguage', register('preferredLanguage'))}>
            {supportedLanguages.map((code) => (
              <option key={code} value={code}>
                {languageMeta[code].label}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('inquiry.fields.ageGroup')} {...fieldProps('ageGroup')}>
          <select defaultValue="" className={inputClass} {...bind('ageGroup', register('ageGroup'))}>
            <option value="" disabled>
              {t('inquiry.choose')}
            </option>
            {ageGroups.map((group) => (
              <option key={group} value={group}>
                {t(`inquiry.ageGroups.${group}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('inquiry.fields.course')} {...fieldProps('courseSlug')} icon={BookOpen}>
          <select className={cn(inputClass, 'ps-10')} {...bind('courseSlug', register('courseSlug'))}>
            <option value="">{t('inquiry.undecidedCourse')}</option>
            {courses.map((course) => (
              <option key={course.id} value={course.slug}>
                {text(course.title)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('inquiry.fields.schedule')} {...fieldProps('preferredSchedule')}>
          <select defaultValue="" className={inputClass} {...bind('preferredSchedule', register('preferredSchedule'))}>
            <option value="" disabled>
              {t('inquiry.choose')}
            </option>
            {schedules.map((slot) => (
              <option key={slot} value={slot}>
                {t(`inquiry.schedules.${slot}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label={t('inquiry.fields.message')} {...fieldProps('message')}>
        <textarea rows={4} placeholder={t('inquiry.placeholders.message')} className={inputClass} {...bind('message', register('message'))} />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-[#2F5E48]">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[#2F5E48]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy('consent')}
            {...register('consent')}
          />
          <span>{t('inquiry.consent', { brand: brand.name })}</span>
        </label>
        {errors.consent?.message && (
          <p id={`${id('consent')}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
            {t(errors.consent.message)}
          </p>
        )}
      </div>

      {/* Honest delivery note: the form prepares a message; the visitor sends it. Nothing is stored on a server. */}
      <p className="rounded-xl bg-[#F5F0E4] px-4 py-3 text-sm text-[#2F5E48]">
        {brand.hasWhatsApp || brand.hasEmail
          ? t('inquiry.deliveryNote', 'This form does not send anything by itself. It prepares your message in WhatsApp or your email app, and your inquiry is only delivered after you press Send there.')
          : t('inquiry.unavailable', 'Online inquiries are not available yet. Please check back soon.')}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        {brand.hasWhatsApp && (
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-semibold text-[#06361A] shadow-md transition hover:brightness-95 active:translate-y-px sm:flex-1"
          >
            <WhatsAppIcon className="size-6" />
            {t('inquiry.sendWhatsApp', 'Prepare in WhatsApp')}
          </button>
        )}
        {brand.hasEmail && (
          <Button type="button" variant="outline" size="lg" onClick={() => void sendByEmail()} className="sm:flex-1">
            <EmailIcon className="size-5" />
            {t('inquiry.sendEmail', 'Prepare an email')}
          </Button>
        )}
      </div>
    </form>
  );
}
