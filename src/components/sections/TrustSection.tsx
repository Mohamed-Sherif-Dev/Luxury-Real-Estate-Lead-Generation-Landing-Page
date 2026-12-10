"use client";

import { Award, Building2, Quote, ShieldCheck } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrustSection() {
  const { trust } = PROJECT_CONFIG;

  return (
    <section className="bg-ivory-200/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={trust.eyebrow}
              title={trust.title}
              description={trust.developerDescription}
            />
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-bronze-500/40 bg-ivory-50 px-4 py-1.5 text-xs font-medium text-bronze-700">
              <ShieldCheck className="h-4 w-4 text-bronze-600" aria-hidden="true" />
              <span>{trust.demoBadge}</span>
            </span>
          </div>
        </AnimatedSection>

        {/* Developer Info + Metrics */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-ivory-300 bg-forest-900 p-7 text-ivory-50 shadow-lg">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-bronze-400 border border-bronze-400/30">
                  <Building2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ivory-50">
                  {trust.developerName}
                </h3>

                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-ivory-200/10 py-5">
                  {trust.metrics.map((metric) => (
                    <div key={metric.id}>
                      <p className="text-lg sm:text-xl font-bold text-bronze-400">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-ivory-200/75">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-ivory-200/85">
                {trust.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400"
                      aria-hidden="true"
                    />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* Demo Testimonials */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {trust.testimonials.map((item, index) => (
              <AnimatedSection key={item.id} delay={index * 0.1}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-sm">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Quote
                        className="h-7 w-7 text-bronze-500/60"
                        aria-hidden="true"
                      />
                      {item.isDemo && (
                        <span className="rounded-full bg-ivory-200 px-3 py-1 text-[11px] font-medium text-charcoal-700">
                          نموذج عرض تجريبي
                        </span>
                      )}
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-charcoal-700">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-6 border-t border-ivory-300/70 pt-4">
                    <p className="text-sm font-semibold text-forest-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-charcoal-500">{item.role}</p>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}