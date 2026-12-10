"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS_DATA } from "@/data/faqs";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS_DATA[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-ivory-100 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            align="center"
            eyebrow="الأسئلة الشائعة"
            title="إجابات سريعة على أبرز استفساراتك"
            description="كل ما تحتاج معرفته عن موقع المشروع، الوحدات، وأنظمة السداد التوضيحية."
          />
        </AnimatedSection>

        <div className="mt-12 space-y-3.5">
          {FAQS_DATA.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <AnimatedSection key={item.id} delay={index * 0.03}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border transition-colors duration-200",
                    isOpen
                      ? "border-bronze-500/60 bg-ivory-50 shadow-sm"
                      : "border-ivory-300 bg-ivory-50/70 hover:border-bronze-400"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-forest-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-bronze-600 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-ivory-200 px-6 pb-5 pt-4 text-sm sm:text-base leading-relaxed text-charcoal-700">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}