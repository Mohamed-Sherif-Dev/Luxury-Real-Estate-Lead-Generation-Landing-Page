"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, Bath, BedDouble, Check, Maximize2 } from "lucide-react";
import type { CurrencyCode, UnitItem } from "@/types/project";
import { formatAreaRange, formatCurrency } from "@/lib/utils";
import { Button } from "./Button";

interface UnitCardProps {
  unit: UnitItem;
  currency: CurrencyCode;
  onInquire: (unit: UnitItem) => void;
}

export function UnitCard({ unit, currency, onInquire }: UnitCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ivory-300/80 bg-ivory-50 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-forest-900/10"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900">
        <Image
          src={unit.image}
          alt={unit.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/15 to-transparent"
        />

        {/* Badges */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-forest-900/85 px-3.5 py-1 text-xs font-medium text-ivory-50 backdrop-blur-sm">
            {unit.categoryLabel}
          </span>
          {unit.badge && (
            <span className="rounded-full bg-bronze-500 px-3.5 py-1 text-xs font-medium text-ivory-50 shadow-sm">
              {unit.badge}
            </span>
          )}
        </div>

        {/* Starting price overlay */}
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between text-ivory-50">
          <div>
            <p className="text-[11px] text-ivory-200/85">
              يبدأ من (سعر توضيحي تجريبي)
            </p>
            <p className="text-lg sm:text-xl font-semibold tracking-wide text-bronze-400">
              {formatCurrency(unit.startingPrice, currency)}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-forest-900">
          {unit.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal-500">
          {unit.subtitle}
        </p>

        {/* Specs grid */}
        <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-ivory-300/70 bg-ivory-100/70 p-3 text-center">
          <div className="flex flex-col items-center gap-1">
            <Maximize2 className="h-4 w-4 text-bronze-600" aria-hidden="true" />
            <span className="text-[11px] text-charcoal-500">المساحة</span>
            <span className="text-xs sm:text-sm font-semibold text-forest-900">
              {formatAreaRange(unit.areaMin, unit.areaMax)}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-ivory-300/80 px-1">
            <BedDouble className="h-4 w-4 text-bronze-600" aria-hidden="true" />
            <span className="text-[11px] text-charcoal-500">الغرف</span>
            <span className="text-xs sm:text-sm font-semibold text-forest-900">
              {unit.bedrooms}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath className="h-4 w-4 text-bronze-600" aria-hidden="true" />
            <span className="text-[11px] text-charcoal-500">الحمامات</span>
            <span className="text-xs sm:text-sm font-semibold text-forest-900">
              {unit.bathrooms}
            </span>
          </div>
        </div>

        {/* Features */}
        <ul className="mt-5 space-y-2 text-sm text-charcoal-700">
          {unit.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 rounded-lg bg-ivory-200/60 px-3 py-2 text-xs text-charcoal-700">
          {unit.paymentSummary}
        </p>

        <div className="mt-6 pt-2">
          <Button
            variant="forest"
            fullWidth
            onClick={() => onInquire(unit)}
            ariaLabel={`استفسر عن ${unit.title}`}
          >
            <span>استفسر عن الوحدة</span>
            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}