import type { UnitCategory, UnitItem } from "@/types/project";

export const UNIT_CATEGORY_FILTERS: Array<{
  id: UnitCategory;
  label: string;
}> = [
  { id: "all", label: "جميع الوحدات" },
  { id: "apartment", label: "شقق فاخرة" },
  { id: "duplex", label: "دوبلكس" },
  { id: "penthouse", label: "بنتهاوس" },
  { id: "villa", label: "فلل مستقلة" },
];

export const UNITS_DATA: UnitItem[] = [
  {
    id: "apt-signature",
    category: "apartment",
    categoryLabel: "شقة سكنية",
    title: "شقة سيجنتشر بإطلالة حدائق",
    subtitle: "تصميم عصري بواجهات زجاجية واسعة وشرفة خاصة",
    areaMin: 145,
    areaMax: 190,
    bedrooms: "2 – 3 غرف نوم",
    bathrooms: "2 – 3 حمامات",
    startingPrice: 7800000,
    paymentSummary: "مقدم يبدأ من 10% وتقسيط حتى 8 سنوات (بيانات تجريبية)",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "تصميم داخلي فاخر لشقة سكنية واسعة بألوان محايدة دافئة",
    badge: "الأكثر طلباً",
    features: [
      "إطلالة مباشرة على المساحات الخضراء",
      "غرفة معيشة مفتوحة مع تراس واسع",
      "موقف سيارات مخصص تحت الأرض",
    ],
  },
  {
    id: "duplex-garden",
    category: "duplex",
    categoryLabel: "دوبلكس بحديقة",
    title: "جاردن دوبلكس خاص",
    subtitle: "رحابة الفيلا بخصوصية مدخل وحديقة خاصة للعائلة",
    areaMin: 235,
    areaMax: 280,
    bedrooms: "3 – 4 غرف نوم",
    bathrooms: "3 – 4 حمامات",
    startingPrice: 12400000,
    paymentSummary: "مقدم يبدأ من 10% وتقسيط حتى 8 سنوات (بيانات تجريبية)",
    image:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "غرفة طعام ومعيشة فاخرة داخل وحدة دوبلكس حديثة",
    badge: "حديقة خاصة",
    features: [
      "طابقان مع فصل كامل بين الاستقبال والغرف",
      "حديقة خاصة بمساحات جلوس خارجية",
      "غرفة مربية بحمام مستقل",
    ],
  },
  {
    id: "penthouse-sky",
    category: "penthouse",
    categoryLabel: "بنتهاوس",
    title: "سكاي بنتهاوس مع روف خاص",
    subtitle: "إطلالة بانورامية مرتفعة على كامل المشروع والمسطحات المائية",
    areaMin: 260,
    areaMax: 320,
    bedrooms: "3 – 4 غرف نوم",
    bathrooms: "4 حمامات",
    startingPrice: 15200000,
    paymentSummary: "مقدم يبدأ من 15% وتقسيط حتى 8 سنوات (بيانات تجريبية)",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "بنتهاوس فاخر بتصميم داخلي مفتوح وإضاءة طبيعية غامرة",
    badge: "إصدار محدود",
    features: [
      "تراس روف خاص قابل للتجهيز بجلسات خارجية",
      "جناح رئيسي واسع مع غرفة ملابس",
      "مصعد خاص أو وصول مباشر",
    ],
  },
  {
    id: "villa-aurelia",
    category: "villa",
    categoryLabel: "فيلا مستقلة",
    title: "فيلا أوريليا المستقلة",
    subtitle: "أقصى درجات الخصوصية والفخامة المعمارية على قطعة أرض مستقلة",
    areaMin: 360,
    areaMax: 460,
    bedrooms: "4 – 5 غرف نوم",
    bathrooms: "5 – 6 حمامات",
    startingPrice: 24500000,
    paymentSummary: "خطط سداد مرنة حتى 8 سنوات (بيانات تجريبية)",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "فيلا فاخرة مستقلة مع مسبح خاص وحديقة مصممة بعناية",
    badge: "فخامة حصرية",
    features: [
      "مسبح وحديقة خاصة محاطة بمساحات خضراء",
      "غرف استقبال مزدوجة الارتفاع",
      "مواقف سيارات خاصة وملاحق خدمية متكاملة",
    ],
  },
];