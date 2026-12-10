"use client";

import { Compass, MapPin, Navigation } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LocationSection() {
  const { location } = PROJECT_CONFIG;

  return (
    <section id="location" className="bg-ivory-100 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Landmarks & Info */}
          <div className="lg:col-span-5">
            <AnimatedSection>
              <SectionHeading
                eyebrow={location.eyebrow}
                title={location.title}
                description={location.description}
              />

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ivory-300 bg-ivory-50 p-4">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-bronze-600"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-forest-900">
                  {location.address}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                {location.landmarks.map((landmark) => (
                  <div
                    key={landmark.id}
                    className="flex items-start gap-3.5 rounded-xl border border-ivory-300/70 bg-ivory-50/70 p-4 transition-colors hover:border-bronze-400"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-900 text-bronze-400">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-forest-900">
                          {landmark.name}
                        </h3>
                        <span className="rounded-full bg-ivory-200 px-2.5 py-0.5 text-[11px] font-medium text-charcoal-700">
                          {landmark.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal-500">
                        {landmark.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Map Area */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.12}>
              <div className="relative overflow-hidden rounded-3xl border border-ivory-300 bg-forest-900 shadow-xl">
                {location.mapEmbedUrl ? (
                  <iframe
                    src={location.mapEmbedUrl}
                    title="خريطة موقع المشروع"
                    className="h-[420px] sm:h-[500px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="relative flex h-[420px] sm:h-[500px] w-full flex-col items-center justify-center overflow-hidden bg-forest-900 p-8 text-center text-ivory-50">
                    {/* Subtle architectural grid lines */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-15"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #d4b886 1px, transparent 1px), linear-gradient(to bottom, #d4b886 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                      }}
                    />

                    {/* Soft radial glow */}
                    <div
                      aria-hidden="true"
                      className="absolute h-72 w-72 rounded-full bg-bronze-500/15 blur-3xl"
                    />

                    <div className="relative z-10 flex flex-col items-center max-w-md">
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-bronze-400/50 bg-forest-800 text-bronze-400 shadow-lg">
                        <Compass className="h-8 w-8" aria-hidden="true" />
                      </div>

                      <span
                        style={{ fontFamily: "var(--font-display)" }}
                        className="mt-5 text-lg font-semibold tracking-[0.2em] text-bronze-400"
                      >
                        {PROJECT_CONFIG.brandNameEn}
                      </span>

                      <h3 className="mt-2 text-xl font-semibold text-ivory-50">
                        {PROJECT_CONFIG.locationLabel}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ivory-200/80">
                        {location.demoMapLabel}
                      </p>

                      <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-bronze-400/40 bg-forest-950/70 px-4 py-2 text-xs text-bronze-400">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>موقع عرض تجريبي — التجمع الخامس</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}