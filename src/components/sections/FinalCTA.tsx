"use client";

import Image from "next/image";
import { ArrowUpLeft, FileText } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

interface FinalCTAProps {
  onStartJourney: () => void;
  onRequestBrochure: () => void;
}

export function FinalCTA({
  onStartJourney,
  onRequestBrochure,
}: FinalCTAProps) {
  const { finalCta } = PROJECT_CONFIG;

  return (
    <section className="relative overflow-hidden bg-forest-950 py-24 lg:py-32 text-ivory-50">
      <Image
        src={finalCta.image}
        alt={finalCta.imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/75 to-forest-950/85"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <p
            style={{ fontFamily: "var(--font-display)" }}
            className="text-sm font-medium tracking-[0.26em] text-bronze-400 uppercase"
          >
            {PROJECT_CONFIG.brandNameEn}
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-ivory-50">
            {finalCta.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory-200/85">
            {finalCta.description}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <Button variant="primary" size="lg" onClick={onStartJourney}>
              <span>{finalCta.primaryCta}</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              variant="outlineLight"
              size="lg"
              onClick={onRequestBrochure}
            >
              <FileText className="h-4 w-4 text-bronze-400" aria-hidden="true" />
              <span>{finalCta.secondaryCta}</span>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}