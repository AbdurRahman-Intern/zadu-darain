import { asset } from "@/lib/asset";
import { useTranslation } from "react-i18next";
import { Seo } from "@/components/shared/Seo";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CourseGrid } from "@/features/courses/components/CourseGrid";
import { FaqList } from "@/features/faq/components/FaqList";
import { CtaBand } from "@/features/home/components/CtaBand";
import { HeroSection } from "@/features/home/components/HeroSection";
import { PricingGrid } from "@/features/pricing/components/PricingGrid";
import { MethodSteps } from "@/features/teaching-method/components/MethodSteps";
import { VideoPanel } from "@/features/teaching-method/components/VideoPanel";
import { TeacherGrid } from "@/features/teachers/components/TeacherGrid";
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

      <Section spacious tone="white" id="teachers" labelledBy="teachers-title">
        <SectionHeading
          id="teachers-title"
          eyebrow={t("teachers.eyebrow")}
          title={t("teachers.title")}
          subtitle={t("teachers.subtitle")}
        />

        <TeacherGrid limit={4} />

        {/* View all */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:mt-14">
          <div aria-hidden="true" className="flex items-center gap-3">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#C59B38]" />
            <svg
              viewBox="0 0 20 20"
              className="size-3.5 text-[#C59B38]"
              fill="currentColor"
            >
              <path d="M10 0l2.2 7.8L20 10l-7.8 2.2L10 20l-2.2-7.8L0 10l7.8-2.2L10 0z" />
            </svg>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#C59B38]" />
          </div>
          <ButtonLink
            to="/teachers"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#C59B38]/40 bg-[#FBE6EB] px-7 py-3.5 text-sm font-semibold text-[#541A33] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#541A33] hover:bg-[#541A33] hover:text-white hover:shadow-lg hover:shadow-[#541A33]/25"
          >
            {t("common.viewAll")}
            <ArrowIcon className="size-4 text-[#C59B38] transition duration-300 group-hover:translate-x-1 group-hover:text-[#E8C766] rtl:group-hover:-translate-x-1" />
          </ButtonLink>
        </div>
      </Section>

      <Gallery />

      <HomeTestimonialsSection />

      <Section spacious tone="ivory" labelledBy="pricing-title">
        <PricingGrid />
      </Section>

      {/* Replace your existing FAQ <Section> with this block */}
      <Section spacious tone="cream" labelledBy="faq-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.6fr]">
          {/* Illustration */}
          <div aria-hidden="true" className="relative hidden self-end lg:block">
            {/* soft arch behind the child */}
            <div className="absolute inset-x-4 bottom-0 top-8 rounded-t-full border border-rose-200/60 bg-rose-100/50" />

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

      <CtaBand />
    </>
  );
}
