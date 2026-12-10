export type Direction = "rtl" | "ltr";

export type MarketCode = "EG" | "SA" | "AE" | "KW" | "QA" | "BH" | "OM";

export type CurrencyCode = "EGP" | "SAR" | "AED" | "KWD" | "QAR" | "BHD" | "OMR";

export interface MarketConfig {
  code: MarketCode;
  nameAr: string;
  nameEn: string;
  currency: CurrencyCode;
  currencySymbolAr: string;
  dialCode: string;
  phonePlaceholder: string;
  phoneExample: string;
  cities: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  note?: string;
}

export type UnitCategory =
  | "all"
  | "apartment"
  | "duplex"
  | "penthouse"
  | "villa";

export interface UnitItem {
  id: string;
  category: Exclude<UnitCategory, "all">;
  categoryLabel: string;
  title: string;
  subtitle: string;
  areaMin: number;
  areaMax: number;
  bedrooms: string;
  bathrooms: string;
  startingPrice: number;
  paymentSummary: string;
  image: string;
  imageAlt: string;
  badge?: string;
  features: string[];
}

export interface PaymentPlan {
  id: string;
  name: string;
  tag?: string;
  highlighted?: boolean;
  downPaymentPercent: number;
  installmentYears: number;
  installmentFrequency: string;
  remainingBalanceNote: string;
  deliveryTimeline: string;
  applicableUnits: string;
  startingPrice: number;
  isDemoData: boolean;
}

export type GalleryCategory =
  | "all"
  | "exterior"
  | "interior"
  | "landscape"
  | "amenities";

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  aspect?: "landscape" | "portrait" | "square";
}

export type AmenityIconName =
  | "trees"
  | "waves"
  | "dumbbell"
  | "building"
  | "footprints"
  | "sparkles"
  | "shield"
  | "car"
  | "store";

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  icon: AmenityIconName;
  image?: string;
  imageAlt?: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  category: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  isDemo: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  href: string;
}

export interface ProjectConfig {
  brandNameEn: string;
  brandNameAr: string;
  tagline: string;
  locationLabel: string;
  defaultMarket: MarketCode;
  direction: Direction;
  demoDisclaimer: string;
  hero: {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    description: string;
    architecturalConceptTitle: string;
    architecturalConceptText: string;
    lifestyleTitle: string;
    lifestyleText: string;
    highlights: string[];
    primaryImage: string;
    primaryImageAlt: string;
    secondaryImage: string;
    secondaryImageAlt: string;
  };
  stats: {
    eyebrow: string;
    title: string;
    demoLabel: string;
    items: ProjectStat[];
  };
  location: {
    eyebrow: string;
    title: string;
    description: string;
    address: string;
    mapEmbedUrl: string | null;
    demoMapLabel: string;
    landmarks: LandmarkItem[];
  };
  trust: {
    eyebrow: string;
    title: string;
    developerName: string;
    developerDescription: string;
    demoBadge: string;
    metrics: { id: string; value: string; label: string }[];
    certifications: string[];
    testimonials: TestimonialItem[];
  };
  virtualTour: {
    eyebrow: string;
    title: string;
    description: string;
    thumbnail: string;
    thumbnailAlt: string;
    videoUrl: string | null;
    durationLabel: string;
  };
  finalCta: {
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  contact: {
    phoneDisplay: string;
    emailDisplay: string;
    salesCenterAddress: string;
    workingHours: string;
    socialLinks: SocialLink[];
  };
  navigation: NavItem[];
  headerCta: string;
  copyrightText: string;
}