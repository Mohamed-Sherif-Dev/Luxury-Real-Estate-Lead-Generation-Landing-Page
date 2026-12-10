"use client";

import Image from "next/image";
import { Check, Compass, Sparkles } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectIntro() {
  const { intro } = PROJECT_CONFIG;

  return (
    <section id="about" className="bg-ivory-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Text Column */}
          <div className="lg:col-span-6">
            <AnimatedSection>
              <SectionHeading
                eyebrow={intro.eyebrow}
                title={intro.title}
                description={intro.description}
              />

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-bronze-400">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-forest-900">
                    {intro.architecturalConceptTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                    {intro.architecturalConceptText}
                  </p>
                </div>

                <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-bronze-400">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-forest-900">
                    {intro.lifestyleTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                    {intro.lifestyleText}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <ul className="mt-8 space-y-3">
                {intro.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-charcoal-700"
                  >
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze-500/15 text-bronze-600">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          {/* Architectural Dual-Image Composition */}
          <div className="lg:col-span-6">
            <AnimatedSection delay={0.15}>
              <div className="relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-forest-900 shadow-2xl shadow-forest-950/15">
                  <Image
                    src={intro.primaryImage}
                    alt={intro.primaryImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 hover:scale-103"
                  />
                </div>

                {/* Floating Secondary Image */}
                <div className="relative -mt-16 ms-auto w-3/4 overflow-hidden rounded-2xl border-4 border-ivory-100 bg-forest-900 shadow-xl sm:w-2/3 lg:-ms-10 lg:mt-0 lg:absolute lg:-bottom-10 lg:start-0">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={intro.secondaryImage}
                      alt={intro.secondaryImageAlt}
                      fill
                      sizes="(max-width: 1024px) 75vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}