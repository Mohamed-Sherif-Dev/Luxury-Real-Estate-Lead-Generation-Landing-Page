"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_DATA, GALLERY_FILTERS } from "@/data/amenities";
import type { GalleryCategory, GalleryItem } from "@/types/project";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === "all"
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const currentIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const handleNext = useCallback(() => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  }, [filteredItems, currentIndex]);

  const handlePrev = useCallback(() => {
    if (filteredItems.length === 0 || currentIndex === -1) return;
    const prevIndex =
      (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[prevIndex]);
  }, [filteredItems, currentIndex]);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      if (e.key === "ArrowLeft") handleNext();
      if (e.key === "ArrowRight") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, handleNext, handlePrev]);

  return (
    <section id="gallery" className="bg-ivory-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="معرض الصور"
              title="لقطات معمارية تعكس تفاصيل الحياة اليومية"
              description="استعرض التصميم الخارجي، المساحات الداخلية، الحدائق، والمسابح بجودة عالية."
            />

            <div
              role="tablist"
              aria-label="تصفية معرض الصور"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_FILTERS.map((filter) => {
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
                        ? "bg-forest-900 text-ivory-50"
                        : "border border-ivory-300 bg-ivory-50 text-charcoal-700 hover:border-bronze-500"
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedItem(item)}
                aria-label={`تكبير صورة: ${item.title}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest-900 text-start shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500 cursor-pointer"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="rounded-full bg-forest-900/80 px-3 py-1 text-[11px] font-medium text-bronze-400 backdrop-blur-sm">
                    {item.categoryLabel}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory-50/15 text-ivory-50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-4">
                  <h3 className="text-base font-semibold text-ivory-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-ivory-200/80 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/92 p-4 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="إغلاق المعرض"
                className="mb-3 ms-auto flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200/25 bg-forest-900/80 text-ivory-50 transition-colors hover:border-bronze-400 hover:text-bronze-400 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Image frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-ivory-200/15 bg-forest-900 shadow-2xl">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>

              {/* Caption & Controls */}
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-ivory-50">
                <div>
                  <span className="text-xs text-bronze-400">
                    {selectedItem.categoryLabel}
                  </span>
                  <h4 className="text-lg font-semibold">
                    {selectedItem.title}
                  </h4>
                  <p className="text-sm text-ivory-200/80">
                    {selectedItem.caption}
                  </p>
                </div>

                {filteredItems.length > 1 && (
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="الصورة السابقة"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200/25 bg-forest-900/80 text-ivory-50 transition-colors hover:border-bronze-400 hover:text-bronze-400 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <span className="px-2 text-xs text-ivory-200/75 tabular-nums">
                      {currentIndex + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="الصورة التالية"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200/25 bg-forest-900/80 text-ivory-50 transition-colors hover:border-bronze-400 hover:text-bronze-400 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}