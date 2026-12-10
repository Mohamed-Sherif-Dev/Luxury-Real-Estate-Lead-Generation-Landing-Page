import type { CurrencyCode } from "@/types/project";

export function cn(
  ...classes: Array<string | undefined | null | false>
): string {
  return classes.filter(Boolean).join(" ");
}

const CURRENCY_LABELS_AR: Record<CurrencyCode, string> = {
  EGP: "ج.م",
  SAR: "ر.س",
  AED: "د.إ",
  KWD: "د.ك",
  QAR: "ر.ق",
  BHD: "د.ب",
  OMR: "ر.ع",
};

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = "EGP",
  useArabicSymbol = true
): string {
  const formattedNumber = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  if (useArabicSymbol) {
    return `${formattedNumber} ${CURRENCY_LABELS_AR[currency]}`;
  }

  return `${formattedNumber} ${currency}`;
}

export function formatAreaRange(min: number, max: number): string {
  if (min === max) {
    return `${min} م²`;
  }
  return `${min} – ${max} م²`;
}

export function formatInternationalPhone(
  dialCode: string,
  rawPhone: string
): string {
  const digits = rawPhone.replace(/[^\d]/g, "");
  const normalized = digits.startsWith("0") ? digits.slice(1) : digits;
  return `${dialCode} ${normalized}`;
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === "undefined") return;
  const cleanId = sectionId.startsWith("#") ? sectionId.slice(1) : sectionId;
  const element = document.getElementById(cleanId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}