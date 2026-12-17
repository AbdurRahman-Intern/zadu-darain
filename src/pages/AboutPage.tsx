import { useTranslation } from 'react-i18next';
import { BookHeart, Check, HeartHandshake, ShieldCheck, Users, Compass, Eye, HandHeart, Sprout, Target } from 'lucide-react';
import { MosqueSkyline } from '@/components/illustrations/Decor';
import { Eyebrow, FeatureHero, GreenCta } from '@/components/page/FeatureHero';
import { Seo } from '@/components/shared/Seo';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Section, SectionHeading } from '@/components/ui/Section';
import { brand } from '@/services/config/brand';

const values = [
  { key: 'faith', icon: BookHeart },
  { key: 'knowledge', icon: Compass },
  { key: 'character', icon: Sprout },
  { key: 'service', icon: HandHeart },
] as const;

const standards = ['s1', 's2', 's3', 's4'] as const;

/* Intentionally contains no invented history, statistics or achievements. */
export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo title={t('seo.about.title')} description={t('seo.about.description')} />
      <FeatureHero
        id="about-hero"
        eyebrow={t('aboutPage.hero.eyebrow', 'About us')}
        lead={t('aboutPage.hero.lead', 'Rooted in Faith,')}
        accent={t('aboutPage.hero.accent', 'Growing Together')}
        subtitle={t('about.subtitle')}
        features={[
          { icon: ShieldCheck, label: t('aboutPage.hero.f1', 'Safe Learning') },
          { icon: Users, label: t('aboutPage.hero.f2', 'Family Partnership') },
          { icon: HeartHandshake, label: t('aboutPage.hero.f3', 'Good Character') },
        ]}
        cta={{ label: t('aboutPage.hero.cta', 'Our Mission'), to: '#intro' }}
      />

      <Section tone="ivory" labelledBy="intro">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t('aboutPage.eyebrow', 'Our Academy')}</Eyebrow>
          <h2 id="intro" className="mt-2 text-3xl sm:text-4xl">{t('about.introTitle')}</h2>
          <p className="mt-4 text-lg text-ink-soft">{t('about.introText', { brand: brand.name })}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {([['mission', Target], ['vision', Eye]] as const).map(([key, Icon]) => (
            <Card key={key} className="p-7">
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-sage text-brand-900">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-2xl">{t(`about.${key}.title`)}</h3>
              <p className="mt-2 text-ink-soft">{t(`about.${key}.text`)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="cream" labelledBy="philosophy">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="philosophy" className="text-3xl">{t('about.philosophyTitle')}</h2>
          <p className="mt-4 text-lg text-ink-soft">{t('about.philosophyText')}</p>
        </div>
      </Section>

      <Section tone="dark" labelledBy="values">
        <MosqueSkyline fill="#315B48" className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-60" />
        <div className="relative">
          <SectionHeading id="values" tone="dark" title={t('about.valuesTitle')} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ key, icon: Icon }) => (
              <li key={key} className="rounded-2xl border border-[#C59B38]/30 bg-white/80 shadow-card p-6 text-center">
                <Icon aria-hidden="true" className="mx-auto mb-3 size-8 text-gold-700" />
                <h3 className="font-sans text-lg font-semibold text-brand-900">{t(`about.values.${key}.title`)}</h3>
                <p className="mt-1.5 text-sm text-ink-soft">{t(`about.values.${key}.text`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="ivory" labelledBy="commitment">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="commitment" className="text-3xl">{t('about.commitmentTitle')}</h2>
            <p className="mt-4 text-lg text-ink-soft">{t('about.commitmentText')}</p>
          </div>
          <Card className="p-7">
            <h2 className="mb-4 text-2xl">{t('about.standardsTitle')}</h2>
            <ul className="space-y-3">
              {standards.map((key) => (
                <li key={key} className="flex items-start gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-500" />
                  {t(`about.standards.${key}`)}
                </li>
              ))}
            </ul>
            <ButtonLink to="/teachers" variant="outline" className="mt-6">
              {t('about.cta')}
              <ArrowIcon />
            </ButtonLink>
          </Card>
        </div>
      </Section>

      <div className="bg-ivory pt-6">
        <GreenCta
          id="about-cta"
          title={t('aboutPage.cta.title', 'Begin Your Journey with Us')}
          text={t('aboutPage.cta.text', 'Book a free trial class and meet your teacher.')}
          button={t('common.bookTrial', 'Book a Free Trial')}
          to="/contact"
        />
      </div>
    </>
  );
}
