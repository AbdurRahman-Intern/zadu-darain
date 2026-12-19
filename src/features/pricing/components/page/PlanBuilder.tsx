import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock, Globe, Users, CalendarDays, Layers, BadgePercent, GraduationCap, BarChart3, Headset } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Eyebrow, PLAN_KINDS, type PlanKind } from './shared';

export const WEEKS_PER_MONTH = 4;
const WEEKLY = [2, 3, 4, 5];
const STUDENTS = [2, 3, 4, 5];
const DURATIONS = [30, 60];
const FALLBACK_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
];

export interface BuilderState {
  plan: PlanKind;
  students: number;
  weekly: number;
  duration: number;
  currency: string;
}

interface Props {
  value: BuilderState;
  onChange: (next: BuilderState) => void;
  currencies?: { code: string; name: string; symbol: string }[];
}

/** A row of pill buttons that behaves as a radio group. */
function Pills<T extends string | number>({
  label, value, options, render, onPick, disabled,
}: { label: string; value: T; options: T[]; render: (v: T) => string; onPick: (v: T) => void; disabled?: boolean }) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex flex-wrap gap-2 rounded-full bg-[#F5F0E4]/70 p-1', disabled && 'opacity-50')}>
      {options.map((opt) => {
        const on = opt === value;
        return (
          <button
            key={String(opt)}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={disabled}
            onClick={() => onPick(opt)}
            className={cn(
              'min-h-11 flex-1 rounded-full px-4 py-2 text-sm font-semibold transition',
              on ? 'bg-[#2F5E48] text-white shadow-md' : 'text-[#2F5E48] hover:bg-white',
            )}
          >
            {render(opt)}
          </button>
        );
      })}
    </div>
  );
}

function Label({ icon: Icon, children, id }: { icon: typeof Users; children: string; id?: string }) {
  return (
    <p id={id} className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#234C3A]">
      <Icon aria-hidden="true" className="size-4 text-[#B8862E]" /> {children}
    </p>
  );
}

export function PlanBuilder({ value, onChange, currencies }: Props) {
  const { t } = useTranslation();
  const currencyId = useId();
  const list = currencies?.length ? currencies : FALLBACK_CURRENCIES;
  const set = (patch: Partial<BuilderState>) => onChange({ ...value, ...patch });
  const individual = value.plan === 'individual';
  const students = individual ? 1 : Math.max(2, value.students);

  const params = new URLSearchParams({
    plan: value.plan, students: String(students), weekly: String(value.weekly), duration: String(value.duration), currency: value.currency,
  });

  const rows: [string, string][] = [
    [t('pricingPage.summary.plan', 'Plan'), t(`pricingPage.builder.${value.plan}`, value.plan)],
    [t('pricingPage.summary.students', 'Students'), String(students)],
    [t('pricingPage.summary.weekly', 'Weekly classes'), String(value.weekly)],
    [t('pricingPage.summary.monthly', 'Monthly classes (per student)'), String(value.weekly * WEEKS_PER_MONTH)],
    [t('pricingPage.summary.duration', 'Duration'), t('pricingPage.builder.minShort', '{{n}} min', { n: value.duration })],
    [t('pricingPage.summary.currency', 'Currency'), value.currency],
  ];

  return (
    <section id="builder" aria-labelledby="builder-title" className="scroll-mt-24 bg-[#FAF8F1] pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_70px_-34px_rgba(58,93,77,0.5)] ring-1 ring-[#C59B38]/40 lg:grid-cols-[17rem_1fr_17rem]">
          {/* Intro panel */}
          <div className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAF8F1] to-[#F5F0E4] p-7 pb-32 lg:pb-7">
            <span aria-hidden="true" className="pointer-events-none absolute inset-2 -z-10 rounded-[1.6rem] border border-[#C59B38]/50" />
            <Eyebrow>{t('pricingPage.builder.eyebrow', 'Build your plan')}</Eyebrow>
            <h2 id="builder-title" className="mt-3 font-display text-3xl font-bold leading-tight text-[#234C3A]">
              {t('pricingPage.builder.title', 'Customize Your Plan')}
            </h2>
            <p className="mt-3 text-sm text-[#2F5E48]">
              {t('pricingPage.builder.text', 'Adjust the options below to find the perfect learning arrangement.')}
            </p>
            <svg aria-hidden="true" viewBox="0 0 320 120" fill="#C6E3D6" className="absolute inset-x-0 bottom-0 -z-10 w-full opacity-90">
              <path d="M10,120 L10,92 Q26,70 42,92 L42,120 Z M56,120 L56,70 Q85,30 114,70 L114,120 Z M126,120 L126,84 Q142,64 158,84 L158,120 Z M175,120 L175,76 Q198,46 221,76 L221,120 Z M235,120 L235,94 Q252,76 270,94 L270,120 Z M280,120 L280,86 Q296,66 312,86 L312,120 Z" />
              <circle cx="85" cy="22" r="6" fill="#C59B38" opacity=".6" />
            </svg>
          </div>

          {/* Controls */}
          <div className="grid gap-x-8 gap-y-5 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <Label icon={Layers}>{t('pricingPage.builder.choosePlan', 'Choose your plan')}</Label>
              <Pills
                label={t('pricingPage.builder.choosePlan', 'Choose your plan')}
                value={value.plan}
                options={PLAN_KINDS}
                render={(k) => t(`pricingPage.builder.${k}`, k[0].toUpperCase() + k.slice(1))}
                onPick={(plan) => set({ plan, students: plan === 'individual' ? 1 : Math.max(2, value.students) })}
              />
            </div>
            <div>
              <Label icon={Clock}>{t('pricingPage.builder.duration', 'Class duration')}</Label>
              <Pills
                label={t('pricingPage.builder.duration', 'Class duration')}
                value={value.duration}
                options={DURATIONS}
                render={(m) => t('pricingPage.builder.minutes', '{{n}} Minutes', { n: m })}
                onPick={(duration) => set({ duration })}
              />
            </div>
            <div>
              <Label icon={Users}>{t('pricingPage.builder.students', 'Number of students')}</Label>
              <Pills
                label={t('pricingPage.builder.students', 'Number of students')}
                value={individual ? 2 : Math.min(5, students)}
                options={STUDENTS}
                render={(n) => (n === 5 ? '5+' : String(n))}
                onPick={(n) => set({ students: n })}
                disabled={individual}
              />
              {individual && <p className="mt-1.5 text-xs text-[#3F6B55]">{t('pricingPage.builder.individualNote', 'The Individual plan is for one student.')}</p>}
            </div>
            <div>
              <Label icon={Globe} id={currencyId}>{t('pricingPage.builder.currency', 'Preferred currency')}</Label>
              <select
                aria-labelledby={currencyId}
                value={value.currency}
                onChange={(e) => set({ currency: e.target.value })}
                className="w-full rounded-full border border-[#CDE1D8] bg-white px-4 py-2.5 text-sm font-medium text-[#1B3A2E] focus:border-[#2F5E48] focus:outline-none focus:ring-2 focus:ring-[#2F5E48]/15"
              >
                {list.map((c) => (
                  <option key={c.code} value={c.code}>{`${c.code} – ${c.name} (${c.symbol})`}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-1">
              <Label icon={CalendarDays}>{t('pricingPage.builder.weekly', 'Classes per week')}</Label>
              <Pills
                label={t('pricingPage.builder.weekly', 'Classes per week')}
                value={value.weekly}
                options={WEEKLY}
                render={String}
                onPick={(weekly) => set({ weekly })}
              />
            </div>
          </div>

          {/* Summary */}
          <aside aria-labelledby="summary-title" className="border-t border-[#DCE8DB] bg-gradient-to-b from-[#FAF8F1] to-[#F5F0E4] p-6 lg:border-s lg:border-t-0">
            <h3 id="summary-title" className="text-center font-display text-xl font-bold text-[#234C3A]">
              {t('pricingPage.summary.title', 'Your Plan Summary')}
            </h3>
            <dl aria-live="polite" className="mt-4 divide-y divide-[#DCE8DB] text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-1.5">
                  <dt className="text-[#2F5E48]">{k}</dt>
                  <dd className="font-semibold text-[#1B3A2E]">{v}</dd>
                </div>
              ))}
            </dl>
            <Link
              to={`/contact?${params.toString()}#inquiry-section`}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#2F5E48] px-5 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-[#E8C766]/50 transition hover:-translate-y-0.5 hover:bg-[#234C3A]"
            >
              {t('pricingPage.summary.cta', 'Request a Quote')}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
            <p className="mt-2 text-center text-xs text-[#3F6B55]">{t('pricingPage.summary.note', 'No fee is calculated yet.')}</p>
          </aside>
        </div>

        {/* Benefits strip */}
        <ul className="mt-6 grid gap-4 rounded-3xl bg-gradient-to-r from-[#F5F0E4] via-white to-[#F5F0E4] p-5 shadow-sm ring-1 ring-[#DCE8DB] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#DCE8DB] rtl:lg:divide-x-reverse">
          {[
            { icon: BadgePercent, k: 'savings', title: 'Family Savings', text: 'Get special discounts for multiple children.' },
            { icon: GraduationCap, k: 'teachers', title: 'Qualified Teachers', text: 'Learn from experienced and caring teachers.' },
            { icon: BarChart3, k: 'progress', title: 'Track Progress', text: "Monitor your child's learning journey." },
            { icon: Headset, k: 'support', title: 'Dedicated Support', text: "We're here to help whenever you need us." },
          ].map(({ icon: Icon, k, title, text }) => (
            <li key={k} className="flex items-center gap-3 lg:px-5">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E8C766] to-[#C59B38] text-white shadow-md">
                <Icon aria-hidden="true" className="size-6" strokeWidth={1.7} />
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#234C3A]">{t(`pricingPage.benefits.${k}.title`, title)}</p>
                <p className="text-xs text-[#2F5E48]">{t(`pricingPage.benefits.${k}.text`, text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
