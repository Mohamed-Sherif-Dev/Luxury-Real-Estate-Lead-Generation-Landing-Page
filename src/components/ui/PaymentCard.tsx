"use client";

import { ArrowUpLeft, CalendarClock, CheckCircle2, Coins } from "lucide-react";
import type { CurrencyCode, PaymentPlan } from "@/types/project";
import { cn, formatCurrency } from "@/lib/utils";
import { Button } from "./Button";

interface PaymentCardProps {
  plan: PaymentPlan;
  currency: CurrencyCode;
  onSelectPlan: (plan: PaymentPlan) => void;
}

export function PaymentCard({
  plan,
  currency,
  onSelectPlan,
}: PaymentCardProps) {
  const isHighlighted = Boolean(plan.highlighted);

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl border p-7 transition-all duration-300",
        isHighlighted
          ? "border-bronze-400/60 bg-forest-900 text-ivory-50 shadow-2xl shadow-forest-950/20"
          : "border-ivory-300 bg-ivory-50 text-charcoal-900 shadow-sm hover:border-bronze-400/70 hover:shadow-lg"
      )}
    >
      {plan.tag && (
        <span
          className={cn(
            "mb-4 inline-flex w-fit rounded-full px-3.5 py-1 text-xs font-medium",
            isHighlighted
              ? "bg-bronze-500 text-ivory-50"
              : "bg-ivory-200 text-forest-900"
          )}
        >
          {plan.tag}
        </span>
      )}

      <h3
        className={cn(
          "text-xl font-semibold",
          isHighlighted ? "text-ivory-50" : "text-forest-900"
        )}
      >
        {plan.name}
      </h3>

      <p
        className={cn(
          "mt-1 text-sm",
          isHighlighted ? "text-ivory-200/80" : "text-charcoal-500"
        )}
      >
        {plan.applicableUnits}
      </p>

      {/* Big KPIs */}
      <div
        className={cn(
          "mt-6 grid grid-cols-2 gap-4 rounded-xl p-4",
          isHighlighted
            ? "bg-forest-800/80 border border-forest-700"
            : "bg-ivory-100 border border-ivory-300/70"
        )}
      >
        <div>
          <span
            className={cn(
              "block text-xs",
              isHighlighted ? "text-ivory-200/75" : "text-charcoal-500"
            )}
          >
            مقدم التعاقد
          </span>
          <span
            className={cn(
              "mt-1 block text-3xl font-bold",
              isHighlighted ? "text-bronze-400" : "text-forest-900"
            )}
          >
            {plan.downPaymentPercent}%
          </span>
        </div>

        <div
          className={cn(
            "border-s ps-4",
            isHighlighted ? "border-forest-700" : "border-ivory-300"
          )}
        >
          <span
            className={cn(
              "block text-xs",
              isHighlighted ? "text-ivory-200/75" : "text-charcoal-500"
            )}
          >
            مدة التقسيط
          </span>
          <span
            className={cn(
              "mt-1 block text-3xl font-bold",
              isHighlighted ? "text-ivory-50" : "text-forest-900"
            )}
          >
            {plan.installmentYears}{" "}
            <span className="text-base font-medium">سنوات</span>
          </span>
        </div>
      </div>

      {/* Details list */}
      <ul className="mt-6 flex-1 space-y-3.5 text-sm">
        <li className="flex items-start gap-2.5">
          <Coins
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              isHighlighted ? "text-bronze-400" : "text-bronze-600"
            )}
            aria-hidden="true"
          />
          <div>
            <span className="font-medium">سعر البداية التوضيحي: </span>
            <span
              className={cn(
                "font-semibold",
                isHighlighted ? "text-bronze-400" : "text-forest-900"
              )}
            >
              {formatCurrency(plan.startingPrice, currency)}
            </span>
          </div>
        </li>

        <li className="flex items-start gap-2.5">
          <CheckCircle2
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              isHighlighted ? "text-bronze-400" : "text-bronze-600"
            )}
            aria-hidden="true"
          />
          <span>
            <strong className="font-medium">دورية السداد:</strong>{" "}
            {plan.installmentFrequency}
          </span>
        </li>

        <li className="flex items-start gap-2.5">
          <CheckCircle2
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              isHighlighted ? "text-bronze-400" : "text-bronze-600"
            )}
            aria-hidden="true"
          />
          <span>
            <strong className="font-medium">الرصيد المتبقي:</strong>{" "}
            {plan.remainingBalanceNote}
          </span>
        </li>

        <li className="flex items-start gap-2.5">
          <CalendarClock
            className={cn(
              "mt-0.5 h-4 w-4 shrink-0",
              isHighlighted ? "text-bronze-400" : "text-bronze-600"
            )}
            aria-hidden="true"
          />
          <span>
            <strong className="font-medium">الجدول الزمني:</strong>{" "}
            {plan.deliveryTimeline}
          </span>
        </li>
      </ul>

      {plan.isDemoData && (
        <p
          className={cn(
            "mt-5 text-[11px]",
            isHighlighted ? "text-ivory-200/65" : "text-charcoal-500"
          )}
        >
          * أرقام توضيحية تجريبية قابلة للتخصيص ولا تمثل عرضاً تعاقدياً ملزماً.
        </p>
      )}

      <div className="mt-5">
        <Button
          variant={isHighlighted ? "primary" : "outlineDark"}
          fullWidth
          onClick={() => onSelectPlan(plan)}
        >
          <span>احصل على تفاصيل الأسعار</span>
          <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}