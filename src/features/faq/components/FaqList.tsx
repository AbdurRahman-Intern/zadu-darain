





import { useState } from "react";
import { useTranslation } from "react-i18next";
import { faqs } from "@/data";
import { useLocalized } from "@/hooks/useLocalized";
import { cn } from "@/lib/cn";
import type { FaqCategory } from "@/types";
import { FaqAccordion } from "./FaqAccordion";

const categories: Array<FaqCategory | "all"> = [
  "all",
  "general",
  "classes",
  "teachers",
  "pricing",
  "technical",
];

interface FaqListProps {
  /** Show category filter chips (used on the FAQ page). */
  withCategories?: boolean;
  limit?: number;
}

export function FaqList({ withCategories = false, limit }: FaqListProps) {
  const { t } = useTranslation();
  const { text } = useLocalized();
  const [category, setCategory] = useState<FaqCategory | "all">("all");

  const items = faqs
    .filter((faq) => category === "all" || faq.category === category)
    .slice(0, limit)
    .map((faq) => ({
      id: faq.id,
      question: text(faq.question),
      answer: text(faq.answer),
    }));

  return (
    <div>
      {withCategories && (
        <div
          role="group"
          aria-label={t("faq.categoryLabel")}
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          {categories.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                category === key
                  ? "border-brand-900 bg-brand-900 text-white"
                  : "border-brand-900/20 bg-white text-brand-900 hover:bg-sage/60",
              )}
            >
              {t(`faq.categories.${key}`)}
            </button>
          ))}
        </div>
      )}
        {/* Re-mount when the filter changes so a previously open answer closes. */}
        <FaqAccordion key={category} items={items} />
    </div>
  );
}
