import type { MarketCode, UnitCategory } from "./project";

export type LeadActionType =
  | "brochure"
  | "pricing"
  | "viewing"
  | "advisor";

export type PreferredContactMethod = "phone" | "whatsapp" | "email";

export interface LeadFormValues {
  actionType: LeadActionType;
  fullName: string;
  phone: string;
  country: MarketCode;
  city: string;
  unitType: Exclude<UnitCategory, "all"> | "undecided";
  budget: string;
  preferredContact: PreferredContactMethod;
  acceptedPrivacy: boolean;
}

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

export type LeadSubmissionStatus = "idle" | "submitting" | "success" | "error";

export interface LeadPayload extends LeadFormValues {
  submittedAt: string;
  source: string;
  projectBrand: string;
  isDemoSimulation: boolean;
}

export interface LeadActionOption {
  id: LeadActionType;
  label: string;
  description: string;
}