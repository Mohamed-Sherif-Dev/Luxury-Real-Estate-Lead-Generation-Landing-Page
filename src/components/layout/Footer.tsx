"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, Phone, X } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { scrollToSection } from "@/lib/utils";

type LegalModalType = "privacy" | "terms" | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <>
      <footer className="border-t border-ivory-200/10 bg-forest-950 text-ivory-200 pb-24 lg:pb-12">
        <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand & Description */}
            <div className="lg:col-span-1">
              <div className="flex flex-col">
                <span
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl font-semibold tracking-[0.18em] text-ivory-50"
                >
                  {PROJECT_CONFIG.brandNameEn}
                </span>
                <span className="mt-1 text-xs text-bronze-400">
                  {PROJECT_CONFIG.tagline}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ivory-200/75">
                {PROJECT_CONFIG.hero.description}
              </p>
              <p className="mt-4 rounded-xl border border-ivory-200/10 bg-forest-900/70 p-3 text-xs leading-relaxed text-ivory-200/70">
                {PROJECT_CONFIG.demoDisclaimer}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-bronze-400">
                روابط سريعة
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PROJECT_CONFIG.navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.href);
                      }}
                      className="text-ivory-200/80 transition-colors hover:text-bronze-400"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("#faq");
                    }}
                    className="text-ivory-200/80 transition-colors hover:text-bronze-400"
                  >
                    الأسئلة الشائعة
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Placeholders */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-bronze-400">
                تواصل معنا (بيانات تجريبية)
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ivory-200/80">
                <li className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400"
                    aria-hidden="true"
                  />
                  <span dir="ltr">{PROJECT_CONFIG.contact.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400"
                    aria-hidden="true"
                  />
                  <span>{PROJECT_CONFIG.contact.emailDisplay}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400"
                    aria-hidden="true"
                  />
                  <span>{PROJECT_CONFIG.contact.salesCenterAddress}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400"
                    aria-hidden="true"
                  />
                  <span>{PROJECT_CONFIG.contact.workingHours}</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-bronze-400">
                تابعنا
              </h3>
              <p className="mt-4 text-sm text-ivory-200/75">
                روابط قابلة للربط المباشر بحسابات التواصل الرسمية للمشروع.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PROJECT_CONFIG.contact.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    onClick={(e) => {
                      if (social.href.startsWith("#")) {
                        e.preventDefault();
                        scrollToSection(social.href);
                      }
                    }}
                    className="rounded-full border border-ivory-200/20 bg-forest-900/60 px-4 py-1.5 text-xs font-medium text-ivory-100 transition-colors hover:border-bronze-400 hover:text-bronze-400"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory-200/10 pt-8 text-xs text-ivory-200/65 sm:flex-row">
            <p>{PROJECT_CONFIG.copyrightText}</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="transition-colors hover:text-bronze-400 cursor-pointer"
              >
                سياسة الخصوصية
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="transition-colors hover:text-bronze-400 cursor-pointer"
              >
                الشروط والأحكام
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Notice Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-ivory-300 bg-ivory-50 p-6 text-charcoal-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="إغلاق"
              className="absolute start-4 top-4 rounded-full p-1.5 text-charcoal-500 transition-colors hover:bg-ivory-200 hover:text-forest-900 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <h4
              id="legal-modal-title"
              className="text-lg font-semibold text-forest-900"
            >
              {legalModal === "privacy" ? "سياسة الخصوصية (نموذج)" : "الشروط والأحكام (نموذج)"}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
              {legalModal === "privacy"
                ? "هذا القالب يعمل على الواجهة الأمامية فقط (Frontend-Only) لأغراض العرض التوضيحي. عند تفعيل الربط مع نظام المبيعات الفعلي، تُستخدم بيانات العميل حصراً للتواصل وتقديم الاستشارات العقارية المطلوبة وفق القوانين المحلية المعمول بها."
                : "جميع المعلومات والأسعار والمساحات ومواعيد التسليم المعروضة في هذا النموذج هي بيانات تجريبية (Demo) ولا تشكّل التزاماً تعاقدياً أو عرضاً استثمارياً ملزماً."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}