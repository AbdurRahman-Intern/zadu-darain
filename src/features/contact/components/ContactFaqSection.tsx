import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';
import faqImage from '@/assets/contact-hero.jpg';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function ContactFaqSection() {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs: FaqItem[] = [
    {
      id: 'register',
      question: t('contact.faq.q1.question', 'How do I register for a course?'),
      answer: t(
        'contact.faq.q1.answer',
        'Complete the inquiry form above or message our admissions team on WhatsApp. We will recommend the right level and guide you through enrollment step by step.'
      ),
    },
    {
      id: 'trial',
      question: t('contact.faq.q2.question', 'Do you offer free trial classes?'),
      answer: t(
        'contact.faq.q2.answer',
        'Yes. New students can request an introductory trial session so you and your family can meet a teacher and experience our learning environment first.'
      ),
    },
    {
      id: 'ages',
      question: t('contact.faq.q3.question', 'Are classes available for children and adults?'),
      answer: t(
        'contact.faq.q3.answer',
        'Yes. We offer age-appropriate tracks and pace for children, youth, and adult learners, from complete beginners to more advanced study.'
      ),
    },
    {
      id: 'schedule',
      question: t('contact.faq.q4.question', 'Can I choose my preferred class schedule?'),
      answer: t(
        'contact.faq.q4.answer',
        'Yes. Class times are coordinated around your availability and time zone so learning fits comfortably into your weekly routine.'
      ),
    },
    {
      id: 'languages',
      question: t('contact.faq.q5.question', 'Which languages do your teachers speak?'),
      answer: t(
        'contact.faq.q5.answer',
        'Our instructional and student support team works across English, Arabic, Pashto, and Dari.'
      ),
    },
  ];

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="relative overflow-hidden bg-[#FAF8F1] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left Arched Image Frame */}
          <div className="relative mx-auto w-full max-w-sm">
            <div className="rounded-t-[9rem] rounded-b-3xl border-[6px] border-[#e6d5b2] bg-[#DCE8DB] p-2 shadow-md">
              <img
                src={faqImage}
                alt={t('contact.faq.imageAlt', 'Student learning with guidance')}
                className="h-80 w-full rounded-t-[8.4rem] rounded-b-2xl object-cover sm:h-96"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right FAQ Accordion */}
          <div>
            <div className="text-center lg:text-start">
              <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#9b7634] uppercase">
                <span className="h-px w-8 bg-[#d8c398]" aria-hidden="true" />
                <span>{t('contact.faq.eyebrow', 'FREQUENTLY ASKED QUESTIONS')}</span>
                <span className="h-px w-8 bg-[#d8c398]" aria-hidden="true" />
              </div>

              <h2
                id="contact-faq-heading"
                className="mt-2 font-serif text-3xl font-semibold text-[#234C3A] sm:text-4xl"
              >
                {t('contact.faq.heading', 'Find Quick Answers')}
              </h2>
              <p className="mt-1.5 text-sm text-[#3F6B55]">
                {t(
                  'contact.faq.subheading',
                  'Get answers to common questions about our courses and services.'
                )}
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {faqs.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-[#DCE8DB] bg-white shadow-sm transition"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-[#1B3A2E] transition hover:bg-[#FAF8F1] sm:text-base focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F5E48]"
                    >
                      <span>{item.question}</span>
                      <span
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#1B3A2E]"
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-[#DCE8DB] bg-[#FAF8F1] px-5 py-4 text-sm leading-relaxed text-[#2F5E48]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}