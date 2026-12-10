"use client";

import type { ReactNode } from "react";
import {
  Building2,
  Car,
  Dumbbell,
  Footprints,
  ShieldCheck,
  Sparkles,
  Store,
  Trees,
  Waves,
} from "lucide-react";
import { AMENITIES_DATA } from "@/data/amenities";
import type { AmenityIconName } from "@/types/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

const AMENITY_ICONS: Record<AmenityIconName, ReactNode> = {
  trees: <Trees className="h-5 w-5" aria-hidden="true" />,
  waves: <Waves className="h-5 w-5" aria-hidden="true" />,
  dumbbell: <Dumbbell className="h-5 w-5" aria-hidden="true" />,
  building: <Building2 className="h-5 w-5" aria-hidden="true" />,
  footprints: <Footprints className="h-5 w-5" aria-hidden="true" />,
  sparkles: <Sparkles className="h-5 w-5" aria-hidden="true" />,
  shield: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  car: <Car className="h-5 w-5" aria-hidden="true" />,
  store: <Store className="h-5 w-5" aria-hidden="true" />,
};

export function Amenities() {
  return (
    <section id="amenities" className="bg-forest-900 py-20 lg:py-28 text-ivory-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            align="center"
            theme="dark"
            eyebrow="المرافق والخدمات"
            title="بيئة متكاملة صُممت لراحة العائلة كل يوم"
            description="مجموعة متناغمة من المرافق الترفيهية والرياضية والخدمية على بُعد خطوات من منزلك (قابلة للتخصيص حسب مواصفات المشروع)."
          />
        </AnimatedSection>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES_DATA.map((amenity, index) => (
            <AnimatedSection key={amenity.id} delay={index * 0.05}>
              <div className="group flex h-full flex-col rounded-2xl border border-ivory-200/10 bg-forest-800/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-bronze-400/50 hover:bg-forest-800/90">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-bronze-400/25 bg-forest-950/60 text-bronze-400 transition-colors duration-300 group-hover:bg-bronze-500 group-hover:text-ivory-50">
                  {AMENITY_ICONS[amenity.icon]}
                </div>
                <h3 className="text-lg font-semibold text-ivory-50">
                  {amenity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-200/75">
                  {amenity.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}