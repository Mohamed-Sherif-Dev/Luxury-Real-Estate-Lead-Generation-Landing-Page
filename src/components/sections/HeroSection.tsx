"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, FileText, MapPin } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface HeroSectionProps {
  onRequestBrochure: () => void;
}

export function HeroSection({ onRequestBrochure }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { hero, brandNameEn, locationLabel } = PROJECT_CONFIG;

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] lg:min-h-screen items-center overflow-hidden bg-forest-950 pt-24 pb-16"
    >
      {/* Background Architectural Image */}
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Luxury Visual Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/65 to-forest-950/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-l from-forest-950/85 via-forest-950/40 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-bronze-400/40 bg-forest-900/70 px-4 py-1.5 text-xs sm:text-sm text-bronze-400 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{locationLabel}</span>
            <span aria-hidden="true" className="text-ivory-200/35">
              |
            </span>
            <span className="text-ivory-100/90">عرض تجريبي</span>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            style={{ fontFamily: "var(--font-display)" }}
            className="mt-6 text-sm sm:text-base font-medium tracking-[0.28em] text-bronze-400 uppercase"
          >
            {brandNameEn}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.2] text-ivory-50"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42 }}
            className="mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-ivory-200/90"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.54 }}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection("#about")}
            >
              <span>{hero.primaryCta}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outlineLight"
              size="lg"
              onClick={onRequestBrochure}
            >
              <FileText className="h-4 w-4 text-bronze-400" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("#about");
        }}
        aria-label="التمرير لاكتشاف المشروع"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-7 start-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-xs text-ivory-200/70 hover:text-bronze-400 transition-colors"
      >
        <span>تصفح المشروع</span>
        <span className="h-8 w-px bg-gradient-to-b from-bronze-400 to-transparent" />
      </motion.a>
    </section>
  );
}