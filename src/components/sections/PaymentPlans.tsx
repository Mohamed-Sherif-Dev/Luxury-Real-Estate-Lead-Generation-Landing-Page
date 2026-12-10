"use client";

import { PAYMENT_PLANS_DATA } from "@/data/payment-plans";
import type { CurrencyCode, PaymentPlan } from "@/types/project";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PaymentCard } from "@/components/ui/PaymentCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PaymentPlansProps {
  currency: CurrencyCode;
  onSelectPlan: (plan: PaymentPlan) => void;
}

export function PaymentPlans({ currency, onSelectPlan }: PaymentPlansProps) {
  return (
    <section id="payment-plans" className="bg-ivory-200/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            align="center"
            eyebrow="خطط السداد التوضيحية"
            title="أنظمة سداد مرنة تلائم خططك المالية"
            description="تتيح النماذج التوضيحية التالية عرض خيارات المقدم وفترات التقسيط بشفافية كاملة دون أي وعود بعوائد استثمارية."
          />
        </AnimatedSection>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {PAYMENT_PLANS_DATA.map((plan, index) => (
            <AnimatedSection key={plan.id} delay={index * 0.1} className="flex">
              <div className="w-full flex">
                <PaymentCard
                  plan={plan}
                  currency={currency}
                  onSelectPlan={onSelectPlan}
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}