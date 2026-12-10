"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { UNIT_CATEGORY_FILTERS, UNITS_DATA } from "@/data/units";
import type { CurrencyCode, UnitCategory, UnitItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { UnitCard } from "@/components/ui/UnitCard";

interface UnitTypesProps {
  currency: CurrencyCode;
  onInquireUnit: (unit: UnitItem) => void;
}

export function UnitTypes({ currency, onInquireUnit }: UnitTypesProps) {
  const [activeCategory, setActiveCategory] = useState<UnitCategory>("all");

  const filteredUnits =
    activeCategory === "all"
      ? UNITS_DATA
      : UNITS_DATA.filter((unit) => unit.category === activeCategory);

  return (
    <section id="units" className="bg-ivory-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="الوحدات والمساحات"
              title="مساحات سكنية مصممة لتناسب أسلوب حياتك"
              description="اختر من بين باقة متنوعة من الشقق، الدوبلكس، البنتهاوس، والفلل المستقلة. جميع المساحات والأسعار المعروضة هي نماذج توضيحية قابلة للتعديل."
            />

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="تصفية الوحدات حسب النوع"
              className="flex flex-wrap gap-2"
            >
              {UNIT_CATEGORY_FILTERS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(filter.id)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer",
                      isSelected
                        ? "bg-forest-900 text-ivory-50 shadow-sm"
                        : "border border-ivory-300 bg-ivory-50 text-charcoal-700 hover:border-bronze-500 hover:text-forest-900"
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredUnits.map((unit) => (
              <UnitCard
                key={unit.id}
                unit={unit}
                currency={currency}
                onInquire={onInquireUnit}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}