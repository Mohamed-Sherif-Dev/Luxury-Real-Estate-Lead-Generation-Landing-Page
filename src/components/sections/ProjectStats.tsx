"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { PROJECT_CONFIG } from "@/data/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    const durationMs = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? target : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {shownValue}
      {suffix}
    </span>
  );
}

export function ProjectStats() {
  const { stats } = PROJECT_CONFIG;

  return (
    <section className="bg-forest-900 py-18 lg:py-24 text-ivory-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={stats.eyebrow}
              title={stats.title}
              theme="dark"
            />
            <span className="inline-flex w-fit rounded-full border border-bronze-400/35 bg-forest-800 px-4 py-1.5 text-xs text-bronze-400">
              {stats.demoLabel}
            </span>
          </div>
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {stats.items.map((stat, index) => (
            <AnimatedSection key={stat.id} delay={index * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-ivory-200/10 bg-forest-800/60 p-5 sm:p-6 transition-colors duration-300 hover:border-bronze-400/45">
                <div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-bronze-400">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2.5 text-sm font-medium leading-snug text-ivory-100">
                    {stat.label}
                  </p>
                </div>
                {stat.note && (
                  <p className="mt-4 text-[11px] text-ivory-200/55">
                    {stat.note}
                  </p>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}