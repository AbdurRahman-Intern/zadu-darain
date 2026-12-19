import { asset } from "@/lib/asset";
import { useTranslation } from "react-i18next";
import { Seo } from "@/components/shared/Seo";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CourseGrid } from "@/features/courses/components/CourseGrid";
import { FaqList } from "@/features/faq/components/FaqList";
import { GreenCta } from "@/components/page/FeatureHero";
import { HeroSection } from "@/features/home/components/HeroSection";
import { HomePlans } from "@/features/home/components/HomePlans";
import { MethodSteps } from "@/features/teaching-method/components/MethodSteps";
import { VideoPanel } from "@/features/teaching-method/components/VideoPanel";
import { HomeTeachers } from "@/features/home/components/HomeTeachers";
import { Gallery } from "@/features/home/components/Gallery";
import HomeTestimonialsSection from "@/features/home/components/HomeTestimonialsSection";

/*
 * Homepage story: promise (hero) -> trust -> what we teach -> why us ->
 * how it works -> who teaches -> proof -> price -> extras -> answers -> invitation.
 * Section backgrounds alternate cream / white / emerald to create rhythm.
 */
export default function HomePage() {
  const { t } = useTranslation();
  return (
    <>
      <Seo
        title={t("seo.home.title")}
        description={t("seo.home.description")}
      />
      <HeroSection />

      <Section spacious tone="ivory" id="courses" labelledBy="courses-title">
        <SectionHeading
          id="courses-title"
          eyebrow={t("homeCourses.eyebrow")}
          title={t("homeCourses.title")}
          subtitle={t("homeCourses.subtitle")}
        />

        <CourseGrid limit={8} />

        <div className="mt-10 flex flex-col items-center gap-3 sm:mt-14">
          <ButtonLink to="/courses" variant="outline">
            {t("common.viewAll")}
            <ArrowIcon />
          </ButtonLink>
          <p className="max-w-md text-center text-xs leading-relaxed text-ink-soft sm:text-sm">
            {t("homeCourses.note", {
              defaultValue:
                "Not sure where to start? Book a free trial class and we will recommend the right course.",
            })}
          </p>
        </div>
      </Section>

      {/* <WhyChooseUs /> */}

      <Section spacious tone="cream" labelledBy="method-title">
        <SectionHeading
          id="method-title"
          eyebrow={t("method.eyebrow")}
          title={t("method.title")}
          subtitle={t("method.subtitle")}
        />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <VideoPanel />
          <MethodSteps />
        </div>
        <p className="mt-10 text-center font-display text-lg text-brand-700">
          {t("method.tagline")}
        </p>
      </Section>

      <HomeTeachers />

      <Gallery />

      <HomeTestimonialsSection />

      <HomePlans />

      {/* Replace your existing FAQ <Section> with this block */}
      <Section spacious tone="cream" labelledBy="faq-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
          {/* Illustration */}
          <div aria-hidden="true" className="relative hidden self-end lg:block">
            {/* soft arch behind the child */}
            <div className="absolute inset-x-4 bottom-0 top-8 rounded-t-full border border-emerald-200/60 bg-emerald-100/50" />

            {/* question marks */}
            <span className="absolute left-6 top-24 -rotate-12 font-serif text-4xl font-bold text-brand-900">
              ?
            </span>
            <span className="absolute left-16 top-12 -rotate-6 font-serif text-5xl font-bold text-brand-900">
              ?
            </span>
            <span className="absolute left-32 top-6 rotate-12 font-serif text-6xl font-bold text-brand-900">
              ?
            </span>

            <img
              src={asset("images/faq-child.png")}
              alt=""
              className="relative mx-auto w-full max-w-sm object-contain pt-32"
            />
          </div>

          {/* Heading + questions */}
          <div>
            <h2
              id="faq-title"
              className="text-center font-serif text-3xl font-bold text-slate-900 sm:text-4xl lg:text-start lg:text-5xl"
            >
              {t("faq.title")}
            </h2>
            <p className="mt-3 text-center text-lg text-slate-600 lg:text-start">
              {t("faq.subtitle")}
            </p>

            <div className="mt-8 lg:ms-8">
              <FaqList limit={5} />
              <div className="mt-6 text-center">
                <ButtonLink to="/faq" variant="outline">
                  {t("common.viewAll")}
                  <ArrowIcon />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="bg-ivory pt-14">
        <GreenCta id="home-cta" title={t("cta.title")} text={t("cta.text")} button={t("cta.trial")} to="/contact" />
      </div>
    </>
  );
}
