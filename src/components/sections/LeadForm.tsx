"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { LEAD_ACTION_OPTIONS, MARKETS_CONFIG, PROJECT_CONFIG } from "@/data/project";
import type {
  LeadActionType,
  LeadFormErrors,
  LeadFormValues,
  LeadPayload,
  LeadSubmissionStatus,
  PreferredContactMethod,
} from "@/types/lead";
import type { MarketCode, UnitCategory } from "@/types/project";
import { cn, formatInternationalPhone } from "@/lib/utils";
import { hasValidationErrors, validateLeadForm } from "@/lib/validation";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface LeadFormProps {
  activeMarket: MarketCode;
  onMarketChange: (market: MarketCode) => void;
  selectedAction: LeadActionType;
  onActionChange: (action: LeadActionType) => void;
  selectedUnit: Exclude<UnitCategory, "all"> | "undecided";
  onUnitChange: (unit: Exclude<UnitCategory, "all"> | "undecided") => void;
}

const BUDGET_OPTIONS: Record<MarketCode, string[]> = {
  EG: [
    "أقل من 8 مليون ج.م",
    "8 – 13 مليون ج.م",
    "13 – 20 مليون ج.م",
    "أكثر من 20 مليون ج.م",
  ],
  SA: [
    "أقل من 1.5 مليون ر.س",
    "1.5 – 2.5 مليون ر.س",
    "2.5 – 4 مليون ر.س",
    "أكثر من 4 مليون ر.س",
  ],
  AE: [
    "أقل من 1.5 مليون د.إ",
    "1.5 – 3 مليون د.إ",
    "3 – 5 مليون د.إ",
    "أكثر من 5 مليون د.إ",
  ],
  KW: ["أقل من 120 ألف د.ك", "120 – 220 ألف د.ك", "أكثر من 220 ألف د.ك"],
  QA: ["أقل من 1.5 مليون ر.ق", "1.5 – 3 مليون ر.ق", "أكثر من 3 مليون ر.ق"],
  BH: ["أقل من 150 ألف د.ب", "150 – 280 ألف د.ب", "أكثر من 280 ألف د.ب"],
  OM: ["أقل من 150 ألف ر.ع", "150 – 280 ألف ر.ع", "أكثر من 280 ألف ر.ع"],
};

export function LeadForm({
  activeMarket,
  onMarketChange,
  selectedAction,
  onActionChange,
  selectedUnit,
  onUnitChange,
}: LeadFormProps) {
  const prefersReducedMotion = useReducedMotion();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(MARKETS_CONFIG[activeMarket].cities[0] ?? "");
  const [budget, setBudget] = useState("");
  const [preferredContact, setPreferredContact] =
    useState<PreferredContactMethod>("whatsapp");
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(true);

  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [status, setStatus] = useState<LeadSubmissionStatus>("idle");
  const [lastPayload, setLastPayload] = useState<LeadPayload | null>(null);

  const currentMarket = MARKETS_CONFIG[activeMarket];

  const handleCountryChange = (newCountry: MarketCode) => {
    onMarketChange(newCountry);
    setCity(MARKETS_CONFIG[newCountry].cities[0] ?? "");
    setBudget("");
    setErrors((prev) => ({ ...prev, phone: undefined, city: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const currentValues: LeadFormValues = {
      actionType: selectedAction,
      fullName,
      phone,
      country: activeMarket,
      city,
      unitType: selectedUnit,
      budget,
      preferredContact,
      acceptedPrivacy,
    };

    const validationErrors = validateLeadForm(currentValues);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const payload: LeadPayload = {
      ...currentValues,
      phone: formatInternationalPhone(currentMarket.dialCode, phone),
      submittedAt: new Date().toISOString(),
      source: "landing-page-2-aurelia",
      projectBrand: PROJECT_CONFIG.brandNameEn,
      isDemoSimulation: true,
    };

    await new Promise((resolve) => setTimeout(resolve, 850));

    setLastPayload(payload);
    setStatus("success");
  };

  const handleReset = () => {
    setStatus("idle");
    setErrors({});
    setFullName("");
    setPhone("");
    setBudget("");
  };

  return (
    <section id="lead-form" className="bg-ivory-200/80 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Persuasive Copy & Trust Column */}
          <div className="lg:col-span-5">
            <AnimatedSection>
              <SectionHeading
                eyebrow="تواصل معنا"
                title="سجل اهتمامك الآن وسيتم التواصل معك."
                description="اختر الخدمة المطلوبة وأدخل بياناتك؛ تم تصميم هذا النموذج بدقة لتوجيه طلبات العملاء المحتملين حسب الدولة ونوع الوحدة."
              />

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-bronze-600"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-forest-900">
                        دعم متعدد الأسواق والعملات
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal-500">
                        يدعم النموذج صيغ أرقام الهواتف والمدن والعملات في مصر، السعودية، الإمارات، ودول الخليج العربي.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5">
                  <div className="flex items-start gap-3">
                    <Lock
                      className="mt-0.5 h-5 w-5 shrink-0 text-bronze-600"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-forest-900">
                        تنويه تجربة الواجهة الأمامية
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal-500">
                        يعمل هذا النموذج محلياً لأغراض العرض والتجربة فقط، ولا يقوم بإرسال البيانات إلى خادم أو فريق مبيعات فعلي قبل ربطه بـ API أو CRM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Interactive Lead Capture Card */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.1}>
              <div className="rounded-3xl border border-ivory-300 bg-ivory-50 p-6 sm:p-8 lg:p-10 shadow-xl shadow-forest-950/5">
                {status === "success" && lastPayload ? (
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="py-6 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-900 text-bronze-400">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold text-forest-900">
                      تم استلام طلبك التجريبي بنجاح
                    </h3>
                    <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal-600">
                      شكراً لك يا <strong>{lastPayload.fullName}</strong>. هذه محاكاة محلية على الواجهة الأمامية للتحقق من تجربة المستخدم—لم يتم إرسال البيانات إلى خادم خارجي.
                    </p>

                    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-ivory-300 bg-ivory-100 p-4 text-start text-xs text-charcoal-700 space-y-1.5">
                      <p>
                        <strong>نوع الطلب:</strong>{" "}
                        {
                          LEAD_ACTION_OPTIONS.find(
                            (o) => o.id === lastPayload.actionType
                          )?.label
                        }
                      </p>
                      <p>
                        <strong>رقم الهاتف المنسّق:</strong>{" "}
                        <span dir="ltr">{lastPayload.phone}</span>
                      </p>
                      <p>
                        <strong>الدولة والمدينة:</strong>{" "}
                        {MARKETS_CONFIG[lastPayload.country].nameAr} —{" "}
                        {lastPayload.city}
                      </p>
                    </div>

                    <div className="mt-7">
                      <Button variant="outlineDark" onClick={handleReset}>
                        إرسال تجربة جديدة
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Action Selector */}
                    <div>
                      <span className="block text-sm font-semibold text-forest-900 mb-3">
                        كيف يمكننا مساعدتك؟
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {LEAD_ACTION_OPTIONS.map((option) => {
                          const isSelected = selectedAction === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => onActionChange(option.id)}
                              className={cn(
                                "rounded-xl border p-3.5 text-start transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-forest-900 bg-forest-900 text-ivory-50 shadow-sm"
                                  : "border-ivory-300 bg-ivory-100/70 text-charcoal-800 hover:border-bronze-500"
                              )}
                            >
                              <span className="block text-sm font-semibold">
                                {option.label}
                              </span>
                              <span
                                className={cn(
                                  "mt-1 block text-[11px]",
                                  isSelected
                                    ? "text-ivory-200/80"
                                    : "text-charcoal-500"
                                )}
                              >
                                {option.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Error Summary Banner */}
                    {status === "error" && hasValidationErrors(errors) && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs sm:text-sm text-red-800"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>يرجى مراجعة الحقول المطلوبة الموضحة أدناه.</span>
                      </div>
                    )}

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-fullName"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          الاسم بالكامل <span className="text-bronze-600">*</span>
                        </label>
                        <input
                          id="lead-fullName"
                          type="text"
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                          }}
                          placeholder="مثال: محمد أحمد علي"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? "error-fullName" : undefined
                          }
                          className={cn(
                            "w-full rounded-xl border bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500",
                            errors.fullName
                              ? "border-red-500"
                              : "border-ivory-300"
                          )}
                        />
                        {errors.fullName && (
                          <p
                            id="error-fullName"
                            className="mt-1.5 text-xs text-red-600"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          رقم الهاتف <span className="text-bronze-600">*</span>
                        </label>
                        <div className="flex" dir="ltr">
                          <span className="inline-flex items-center rounded-s-xl border border-e-0 border-ivory-300 bg-ivory-200/70 px-3 text-xs font-semibold text-forest-900">
                            {currentMarket.dialCode}
                          </span>
                          <input
                            id="lead-phone"
                            type="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                            }}
                            placeholder={currentMarket.phonePlaceholder}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? "error-phone" : undefined
                            }
                            className={cn(
                              "w-full rounded-e-xl border bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500",
                              errors.phone
                                ? "border-red-500"
                                : "border-ivory-300"
                            )}
                          />
                        </div>
                        {errors.phone && (
                          <p
                            id="error-phone"
                            className="mt-1.5 text-xs text-red-600"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Country & City */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-country"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          الدولة <span className="text-bronze-600">*</span>
                        </label>
                        <select
                          id="lead-country"
                          value={activeMarket}
                          onChange={(e) =>
                            handleCountryChange(e.target.value as MarketCode)
                          }
                          className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500"
                        >
                          {Object.values(MARKETS_CONFIG).map((market) => (
                            <option key={market.code} value={market.code}>
                              {market.nameAr} ({market.currencySymbolAr})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="lead-city"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          المدينة / المحافظة{" "}
                          <span className="text-bronze-600">*</span>
                        </label>
                        <select
                          id="lead-city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500"
                        >
                          {currentMarket.cities.map((cityOption) => (
                            <option key={cityOption} value={cityOption}>
                              {cityOption}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Unit Type & Budget */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-unitType"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          نوع الوحدة المهتم بها{" "}
                          <span className="text-bronze-600">*</span>
                        </label>
                        <select
                          id="lead-unitType"
                          value={selectedUnit}
                          onChange={(e) =>
                            onUnitChange(
                              e.target.value as LeadFormValues["unitType"]
                            )
                          }
                          className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500"
                        >
                          <option value="apartment">شقة سكنية</option>
                          <option value="duplex">دوبلكس</option>
                          <option value="penthouse">بنتهاوس</option>
                          <option value="villa">فيلا مستقلة</option>
                          <option value="undecided">
                            لم أحدد بعد — أرغب في استشارة
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="lead-budget"
                          className="block text-sm font-medium text-forest-900 mb-1.5"
                        >
                          الميزانية المتوقعة (اختياري)
                        </label>
                        <select
                          id="lead-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full rounded-xl border border-ivory-300 bg-white px-4 py-3 text-sm text-charcoal-900 outline-none transition-colors focus:border-bronze-500"
                        >
                          <option value="">اختر النطاق التقديري</option>
                          {BUDGET_OPTIONS[activeMarket].map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Contact Method */}
                    <div>
                      <span className="block text-sm font-medium text-forest-900 mb-2">
                        طريقة التواصل المفضلة
                      </span>
                      <div className="grid grid-cols-3 gap-2.5">
                        {(
                          [
                            { id: "whatsapp", label: "واتساب" },
                            { id: "phone", label: "اتصال هاتفي" },
                            { id: "email", label: "بريد إلكتروني" },
                          ] as Array<{
                            id: PreferredContactMethod;
                            label: string;
                          }>
                        ).map((method) => {
                          const isSelected = preferredContact === method.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setPreferredContact(method.id)}
                              className={cn(
                                "flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                                isSelected
                                  ? "border-bronze-500 bg-bronze-500/15 text-forest-900"
                                  : "border-ivory-300 bg-white text-charcoal-600 hover:border-bronze-400"
                              )}
                            >
                              <MessageSquare
                                className="h-3.5 w-3.5 hidden sm:inline"
                                aria-hidden="true"
                              />
                              <span>{method.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Privacy Notice Checkbox */}
                    <div>
                      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acceptedPrivacy}
                          onChange={(e) => {
                            setAcceptedPrivacy(e.target.checked);
                            setErrors((prev) => ({
                              ...prev,
                              acceptedPrivacy: undefined,
                            }));
                          }}
                          className="mt-0.5 h-4 w-4 rounded border-ivory-300 accent-forest-900"
                        />
                        <span>
                          أوافق على إشعار الخصوصية وأقر بأن هذا النموذج تجربة محلية للعرض فقط.
                        </span>
                      </label>
                      {errors.acceptedPrivacy && (
                        <p className="mt-1.5 text-xs text-red-600">
                          {errors.acceptedPrivacy}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2
                            className="h-5 w-5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>جاري معالجة الطلب التجريبي...</span>
                        </>
                      ) : (
                        <>
                          <span>سجل اهتمامك الآن وسيتم التواصل معك</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}