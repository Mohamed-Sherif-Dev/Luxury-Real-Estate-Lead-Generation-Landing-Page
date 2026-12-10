"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Film, Play, X } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface VirtualTourProps {
  onRequestViewing: () => void;
}

export function VirtualTour({ onRequestViewing }: VirtualTourProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { virtualTour } = PROJECT_CONFIG;

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  return (
    <section id="virtual-tour" className="bg-forest-950 py-20 lg:py-28 text-ivory-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            align="center"
            theme="dark"
            eyebrow={virtualTour.eyebrow}
            title={virtualTour.title}
            description={virtualTour.description}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.12} className="mt-12">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-ivory-200/15 bg-forest-900 shadow-2xl">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={virtualTour.thumbnail}
                alt={virtualTour.thumbnailAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-forest-950/45 transition-colors duration-300 hover:bg-forest-950/35"
              />

              {/* Play Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-label="تشغيل الجولة المرئية للمشروع"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className="group flex h-20 w-20 items-center justify-center rounded-full border border-bronze-400/70 bg-bronze-500/90 text-ivory-50 shadow-2xl shadow-forest-950/50 backdrop-blur-sm transition-colors hover:bg-bronze-500 cursor-pointer"
                >
                  <Play
                    className="h-8 w-8 fill-current translate-x-[-2px]"
                    aria-hidden="true"
                  />
                </motion.button>

                <span className="mt-4 rounded-full border border-ivory-200/20 bg-forest-950/75 px-4 py-1.5 text-xs sm:text-sm text-ivory-100 backdrop-blur-sm">
                  {virtualTour.durationLabel}
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Video / Tour Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={virtualTour.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/92 p-4 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl border border-ivory-200/15 bg-forest-900 p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-ivory-50">
                  {virtualTour.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="إغلاق النافذة"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-200/20 text-ivory-100 transition-colors hover:border-bronze-400 hover:text-bronze-400 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {virtualTour.videoUrl ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                  <iframe
                    src={virtualTour.videoUrl}
                    title={virtualTour.title}
                    className="h-full w-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-ivory-200/10 bg-forest-950/80 p-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-bronze-400">
                    <Film className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-ivory-50">
                    مساحة مخصصة لفيديو المشروع أو الجولة الافتراضية 360°
                  </h4>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ivory-200/75">
                    في النسخة الفعلية للمشروع، يمكنك وضع رابط فيديو YouTube أو Vimeo أو ملف MP4 داخل حقل <code className="text-bronze-400">videoUrl</code> في ملف الإعدادات ليظهر هنا مباشرة.
                  </p>
                  <div className="mt-6">
                    <Button
                      variant="primary"
                      onClick={() => {
                        setModalOpen(false);
                        onRequestViewing();
                      }}
                    >
                      احجز معاينة فعلية للمشروع
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}