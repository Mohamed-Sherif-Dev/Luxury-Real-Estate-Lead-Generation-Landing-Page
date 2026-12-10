import type { LeadFormErrors, LeadFormValues } from "@/types/lead";
import type { MarketCode } from "@/types/project";

const PHONE_PATTERNS: Record<MarketCode, RegExp> = {
  // Egypt: 10 digits without leading 0 (10/11/12/15xxxxxxxx) or 11 digits with leading 0
  EG: /^(?:0)?1[0125]\d{8}$/,
  // Saudi Arabia: 9 digits without leading 0 (5xxxxxxxx) or 10 digits with leading 0
  SA: /^(?:0)?5\d{8}$/,
  // UAE: 9 digits without leading 0 (5xxxxxxxx) or 10 digits with leading 0
  AE: /^(?:0)?5\d{8}$/,
  // Kuwait: 8 digits (5/6/9xxxxxxx)
  KW: /^[569]\d{7}$/,
  // Qatar: 8 digits (3/5/6/7xxxxxxx)
  QA: /^[3567]\d{7}$/,
  // Bahrain: 8 digits (3/6xxxxxxx)
  BH: /^[36]\d{7}$/,
  // Oman: 8 digits (7/9xxxxxxx)
  OM: /^[79]\d{7}$/,
};

const PHONE_ERROR_MESSAGES: Record<MarketCode, string> = {
  EG: "يرجى إدخال رقم هاتف مصري صحيح (مثال: 01012345678).",
  SA: "يرجى إدخال رقم جوال سعودي صحيح (مثال: 0512345678).",
  AE: "يرجى إدخال رقم هاتف إماراتي صحيح (مثال: 0501234567).",
  KW: "يرجى إدخال رقم هاتف كويتي صحيح مكوّن من 8 أرقام.",
  QA: "يرجى إدخال رقم هاتف قطري صحيح مكوّن من 8 أرقام.",
  BH: "يرجى إدخال رقم هاتف بحريني صحيح مكوّن من 8 أرقام.",
  OM: "يرجى إدخال رقم هاتف عُماني صحيح مكوّن من 8 أرقام.",
};

export function validatePhoneNumber(
  phone: string,
  country: MarketCode
): string | undefined {
  const cleaned = phone.replace(/[\s\-()]/g, "").trim();
  if (!cleaned) {
    return "رقم الهاتف مطلوب للتواصل معك.";
  }

  const pattern = PHONE_PATTERNS[country];
  if (!pattern.test(cleaned)) {
    return PHONE_ERROR_MESSAGES[country];
  }

  return undefined;
}

export function validateLeadForm(values: LeadFormValues): LeadFormErrors {
  const errors: LeadFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 3) {
    errors.fullName = "يرجى كتابة الاسم بالكامل (3 أحرف على الأقل).";
  }

  const phoneError = validatePhoneNumber(values.phone, values.country);
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (!values.city.trim()) {
    errors.city = "يرجى اختيار المدينة أو المحافظة.";
  }

  if (!values.unitType) {
    errors.unitType = "يرجى اختيار نوع الوحدة المهتم بها.";
  }

  if (!values.acceptedPrivacy) {
    errors.acceptedPrivacy =
      "يرجى الموافقة على إشعار الخصوصية للمتابعة.";
  }

  return errors;
}

export function hasValidationErrors(errors: LeadFormErrors): boolean {
  return Object.keys(errors).length > 0;
}