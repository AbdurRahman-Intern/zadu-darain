import { useEffect, useId, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useMutation } from '@tanstack/react-query';
import { useForm, type FieldError, type UseFormRegisterReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BookOpen, CheckCircle2, Globe, Languages, MessageCircle, Phone, User, type LucideIcon } from 'lucide-react';
import { Button, ButtonAnchor } from '@/components/ui/Button';
import { useCourses } from '@/features/courses/hooks/useCourses';
import { useLocalized } from '@/hooks/useLocalized';
import { cn } from '@/lib/cn';
import { languageMeta, supportedLanguages } from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { brand } from '@/services/config/brand';
import { env } from '@/services/config/env';
import type { InquiryInput } from '@/types';
import { inquirySchema, type InquiryFormValues } from '../schema';
import { inquiryService } from '../services/inquiryService';

const ageGroups = ['children', 'teens', 'adults'] as const;
const schedules = ['morning', 'afternoon', 'evening', 'weekend', 'flexible'] as const;

const inputClass =
  'w-full rounded-xl border border-[#CDE1D8] bg-white px-4 py-3 text-sm text-[#1B3A2E] placeholder:text-[#789286] ' +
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
  const { data: courses } = useCourses();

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
    trigger,
    getValues,
    setValue,
    reset,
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

  // The course <select> has no matching <option> until courses load, so the preset
  // from the URL is applied again once the options exist.
  const coursesLoaded = Boolean(courses?.length);
  useEffect(() => {
    if (coursesLoaded && presetCourse) setValue('courseSlug', presetCourse);
  }, [coursesLoaded, presetCourse, setValue]);

  const mutation = useMutation({
    mutationFn: (values: InquiryFormValues) => {
      const payload: InquiryInput = { ...values };
      return inquiryService.create(payload);
    },
  });

  const greeting = t('inquiry.whatsappGreeting');

  /** Validates first, then opens WhatsApp with the entered details. */
  const sendViaWhatsApp = async () => {
    if (!(await trigger())) return;
    window.open(buildWhatsAppUrl(buildInquiryMessage(greeting, getValues())), '_blank', 'noopener,noreferrer');
  };

  if (mutation.isSuccess) {
    return (
      <div role="status" className="rounded-3xl border border-brand-900/10 bg-white p-8 text-center shadow-card">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-14 text-brand-500" />
        <h2 className="mt-4 text-3xl">{t('inquiry.successTitle')}</h2>
        <p className="mt-2 text-ink-soft">{t('inquiry.successText')}</p>
        {env.apiMode === 'mock' && (
          <p className="mx-auto mt-4 max-w-md rounded-xl bg-gold-500/15 px-4 py-3 text-sm text-gold-700">{t('inquiry.demoNotice')}</p>
        )}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonAnchor href={buildWhatsAppUrl(buildInquiryMessage(greeting, getValues()))} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" className="size-4" />
            {t('inquiry.whatsappContinue')}
          </ButtonAnchor>
          <Button
            variant="outline"
            onClick={() => {
              mutation.reset();
              reset();
            }}
          >
            {t('inquiry.newRequest')}
          </Button>
        </div>
      </div>
    );
  }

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
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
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
            {(courses ?? []).map((course) => (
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

      {mutation.isError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {t('inquiry.errors.submitFailed')}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={mutation.isPending} className="sm:flex-1">
          {mutation.isPending ? t('inquiry.submitting') : t('inquiry.submit')}
        </Button>
        <Button variant="outline" size="lg" onClick={() => void sendViaWhatsApp()} className="sm:flex-1">
          <MessageCircle aria-hidden="true" className="size-5" />
          {t('inquiry.whatsappInstead')}
        </Button>
      </div>
    </form>
  );
}
