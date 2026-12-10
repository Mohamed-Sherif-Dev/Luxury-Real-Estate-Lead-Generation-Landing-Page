import type { MarketCode, MarketConfig, ProjectConfig } from "@/types/project";
import type { LeadActionOption } from "@/types/lead";

export const MARKETS_CONFIG: Record<MarketCode, MarketConfig> = {
  EG: {
    code: "EG",
    nameAr: "مصر",
    nameEn: "Egypt",
    currency: "EGP",
    currencySymbolAr: "ج.م",
    dialCode: "+20",
    phonePlaceholder: "010 1234 5678",
    phoneExample: "01012345678",
    cities: [
      "القاهرة الجديدة",
      "الشيخ زايد",
      "6 أكتوبر",
      "العاصمة الإدارية الجديدة",
      "مدينة نصر",
      "المعادي",
      "الإسكندرية",
      "المنصورة",
      "طنطا",
      "أخرى",
    ],
  },
  SA: {
    code: "SA",
    nameAr: "المملكة العربية السعودية",
    nameEn: "Saudi Arabia",
    currency: "SAR",
    currencySymbolAr: "ر.س",
    dialCode: "+966",
    phonePlaceholder: "051 234 5678",
    phoneExample: "0512345678",
    cities: [
      "الرياض",
      "جدة",
      "الدمام",
      "الخبر",
      "مكة المكرمة",
      "المدينة المنورة",
      "أبها",
      "أخرى",
    ],
  },
  AE: {
    code: "AE",
    nameAr: "الإمارات العربية المتحدة",
    nameEn: "United Arab Emirates",
    currency: "AED",
    currencySymbolAr: "د.إ",
    dialCode: "+971",
    phonePlaceholder: "050 123 4567",
    phoneExample: "0501234567",
    cities: [
      "دبي",
      "أبوظبي",
      "الشارقة",
      "عجمان",
      "رأس الخيمة",
      "أخرى",
    ],
  },
  KW: {
    code: "KW",
    nameAr: "الكويت",
    nameEn: "Kuwait",
    currency: "KWD",
    currencySymbolAr: "د.ك",
    dialCode: "+965",
    phonePlaceholder: "5123 4567",
    phoneExample: "51234567",
    cities: ["مدينة الكويت", "حولي", "السالمية", "الأحمدي", "الجهراء"],
  },
  QA: {
    code: "QA",
    nameAr: "قطر",
    nameEn: "Qatar",
    currency: "QAR",
    currencySymbolAr: "ر.ق",
    dialCode: "+974",
    phonePlaceholder: "5123 4567",
    phoneExample: "51234567",
    cities: ["الدوحة", "لوسيل", "الوكرة", "الخور", "الريان"],
  },
  BH: {
    code: "BH",
    nameAr: "البحرين",
    nameEn: "Bahrain",
    currency: "BHD",
    currencySymbolAr: "د.ب",
    dialCode: "+973",
    phonePlaceholder: "3123 4567",
    phoneExample: "31234567",
    cities: ["المنامة", "المحرق", "الرفاع", "مدينة عيسى"],
  },
  OM: {
    code: "OM",
    nameAr: "سلطنة عُمان",
    nameEn: "Oman",
    currency: "OMR",
    currencySymbolAr: "ر.ع",
    dialCode: "+968",
    phonePlaceholder: "9123 4567",
    phoneExample: "91234567",
    cities: ["مسقط", "صلالة", "صحار", "نزوى"],
  },
};

export const LEAD_ACTION_OPTIONS: LeadActionOption[] = [
  {
    id: "brochure",
    label: "طلب البروشور",
    description: "استلم الملف التعريفي والمخططات المعمارية الكاملة",
  },
  {
    id: "pricing",
    label: "الاستفسار عن الأسعار",
    description: "تعرّف على تفاصيل الأسعار وخطط السداد المتاحة",
  },
  {
    id: "viewing",
    label: "حجز معاينة للمشروع",
    description: "حدد موعداً لزيارة موقع المشروع ومشاهدة النماذج",
  },
  {
    id: "advisor",
    label: "التواصل مع مستشار عقاري",
    description: "احصل على استشارة مخصصة لاختيار الوحدة الأنسب لك",
  },
];

export const PROJECT_CONFIG: ProjectConfig = {
  brandNameEn: "AURELIA RESIDENCES",
  brandNameAr: "أوريليا ريزيدنسز",
  tagline: "مجمع سكني فاخر — القاهرة الجديدة",
  locationLabel: "القاهرة الجديدة، مصر",
  defaultMarket: "EG",
  direction: "rtl",
  demoDisclaimer:
    "ملاحظة: جميع البيانات والأرقام والصور المعروضة هي محتوى تعريفي تجريبي (Demo) مخصص للعرض فقط ولا تمثل بيانات تعاقدية أو وعوداً استثمارية فعلية.",
  navigation: [
    { label: "عن المشروع", href: "#about" },
    { label: "الوحدات", href: "#units" },
    { label: "خطط السداد", href: "#payment-plans" },
    { label: "الموقع", href: "#location" },
    { label: "تواصل معنا", href: "#lead-form" },
  ],
  headerCta: "احجز وحدتك الآن",
  hero: {
    badge: "القاهرة الجديدة • مجتمع سكني متكامل (عرض تجريبي)",
    headline: "حياة استثنائية تبدأ من اختيارك الصحيح.",
    description:
      "اكتشف تجربة سكنية تجمع بين التصميم المعماري الراقي، والمساحات المتناغمة، والموقع الاستراتيجي.",
    primaryCta: "اكتشف المشروع",
    secondaryCta: "اطلب البروشور",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    imageAlt:
      "واجهة معمارية فاخرة لمجمع سكني حديث محاط بالمساحات الخضراء",
  },
  intro: {
    eyebrow: "فلسفة التصميم والحياة",
    title: "حيث تلتقي العمارة المعاصرة بالسكينة والخصوصية",
    description:
      "صُمّم مشروع أوريليا ريزيدنسز ليعيد تعريف مفهوم السكن الراقي في القاهرة الجديدة؛ عبر تخطيط عمراني يوازن بين الكتلة المعمارية والطبيعة المفتوحة ليمنح كل عائلة خصوصية كاملة وإطلالات هادئة.",
    architecturalConceptTitle: "الرؤية المعمارية",
    architecturalConceptText:
      "خطوط معمارية نظيفة، واجهات حجرية وزجاجية تسمح بدخول الإضاءة الطبيعية طوال اليوم، مع توزيع مدروس للمباني يضمن التهوية المستمرة وتقليل الكثافة البنائية.",
    lifestyleTitle: "أسلوب الحياة المتكامل",
    lifestyleText:
      "مسارات للمشي وسط الحدائق، مناطق هادئة للاسترخاء، وخدمات يومية متكاملة تبعد خطوات قليلة عن منزلك دون المساس بهدوء المنطقة السكنية.",
    highlights: [
      "تصميم معماري منخفض الكثافة يراعي الخصوصية التامة",
      "توزيع ذكي للمساحات الداخلية يناسب احتياجات العائلات العصرية",
      "إطلالات مفتوحة على حدائق ومسطحات مائية متناغمة",
      "بنية تحتية حديثة وأنظمة أمان متكاملة على مدار الساعة",
    ],
    primaryImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
    primaryImageAlt: "فيلا سكنية فاخرة مع حديقة ومسبح بتصميم معماري معاصر",
    secondaryImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    secondaryImageAlt: "تصميم داخلي فاخر لغرفة معيشة واسعة بإضاءة طبيعية",
  },
  stats: {
    eyebrow: "مؤشرات المشروع",
    title: "أرقام تعكس تخطيطاً متوازناً (بيانات عرض تجريبية)",
    demoLabel: "أرقام توضيحية قابلة للتعديل حسب المشروع الفعلي",
    items: [
      {
        id: "area",
        value: 42,
        suffix: " فدان",
        label: "المساحة الإجمالية للمشروع",
        note: "بيانات تجريبية",
      },
      {
        id: "green",
        value: 82,
        suffix: "%",
        label: "نسبة المساحات الخضراء واللاندسكيب",
        note: "بيانات تجريبية",
      },
      {
        id: "units",
        value: 640,
        suffix: " وحدة",
        label: "إجمالي الوحدات السكنية المتنوعة",
        note: "بيانات تجريبية",
      },
      {
        id: "buildings",
        value: 28,
        suffix: " مبنى",
        label: "مبانٍ سكنية منخفضة الارتفاع",
        note: "بيانات تجريبية",
      },
      {
        id: "phases",
        value: 3,
        suffix: " مراحل",
        label: "مراحل التطوير المخططة",
        note: "بيانات تجريبية",
      },
    ],
  },
  location: {
    eyebrow: "الموقع الاستراتيجي",
    title: "في قلب القاهرة الجديدة — اتصال مباشر بأهم المحاور",
    description:
      "يتمتع المشروع بموقع محوري يسهّل الوصول إلى المناطق الحيوية ومراكز الأعمال والخدمات التعليمية والصحية، مع الحفاظ على عزلة هادئة بعيداً عن صخب الطرق الرئيسية.",
    address: "منطقة التجمع الخامس، القاهرة الجديدة، جمهورية مصر العربية (موقع عرض تجريبي)",
    mapEmbedUrl: null,
    demoMapLabel: "خريطة توضيحية — موقع عرض تجريبي (يمكن ربط خريطة Google Maps مباشرة من الإعدادات)",
    landmarks: [
      {
        id: "roads",
        name: "المحاور والطرق الرئيسية",
        category: "سهولة الوصول",
        note: "ربط مباشر بمحاور القاهرة الجديدة والطريق الدائري",
      },
      {
        id: "malls",
        name: "مراكز التسوق والترفيه",
        category: "تسوق وخدمات",
        note: "قريب من أبرز المولات والمناطق التجارية في التجمع الخامس",
      },
      {
        id: "education",
        name: "المدارس والجامعات الدولية",
        category: "تعليم",
        note: "نطاق يضم مؤسسات تعليمية دولية وجامعات مرموقة",
      },
      {
        id: "medical",
        name: "المراكز الطبية والمستشفيات",
        category: "رعاية صحية",
        note: "وصول ميسّر إلى مستشفيات ومراكز طبية متكاملة",
      },
      {
        id: "business",
        name: "مناطق الأعمال والبنوك",
        category: "أعمال",
        note: "على مقربة من المجمعات الإدارية ومقرات الشركات الكبرى",
      },
    ],
  },
  trust: {
    eyebrow: "المصداقية والخبرة",
    title: "معايير تطوير عقاري تضع الجودة والثقة أولاً",
    developerName: "مجموعة أوريليا للتطوير العقاري (علامة تجريبية للعرض)",
    developerDescription:
      "تم تصميم هذا القسم لإبراز سجل المطور العقاري، سابقة الأعمال، الاعتمادات الهندسية، وآراء العملاء الحقيقية عند تخصيص القالب لمشروع فعلي.",
    demoBadge: "قسم تعريفي تجريبي — استبدل المحتوى ببيانات المطور الموثقة",
    metrics: [
      { id: "exp", value: "+15 عاماً", label: "خبرة تطويرية (نموذج تجريبي)" },
      { id: "projects", value: "6 مشاريع", label: "مشاريع سابقة (نموذج تجريبي)" },
      { id: "quality", value: "معايير دولية", label: "التزام هندسي ومعماري" },
    ],
    certifications: [
      "مساحة مخصصة لشهادات الجودة والاعتماد الهندسي (نموذج تجريبي)",
      "مساحة مخصصة للجوائز المعمارية والتصميمية الموثقة",
      "توثيق الشراكات مع مكاتب الاستشارات الهندسية",
    ],
    testimonials: [
      {
        id: "t1",
        name: "أحمد م. — عميل افتراضي (نموذج عرض)",
        role: "مستثمر عقاري",
        quote:
          "نموذج تعليق توضيحي يعرض كيف يظهر رأي العميل حول وضوح التخطيط وجودة التصميم وتجربة الحجز.",
        isDemo: true,
      },
      {
        id: "t2",
        name: "سارة ع. — عميلة افتراضية (نموذج عرض)",
        role: "باحثة عن سكن عائلي",
        quote:
          "نموذج تعليق توضيحي يبرز اهتمام العائلات بالمساحات الخضراء، الخصوصية، وتنوع أنظمة السداد.",
        isDemo: true,
      },
    ],
  },
  virtualTour: {
    eyebrow: "جولة مرئية في المشروع",
    title: "استكشف تفاصيل أوريليا ريزيدنسز عن قرب",
    description:
      "شاهد تصوراً مرئياً للواجهات المعمارية، المساحات المفتوحة، وتصميم الوحدات الداخلية. يمكنك استبدال هذا المشغّل بفيديو تعريفي حقيقي أو جولة افتراضية 360° بسهولة.",
    thumbnail:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    thumbnailAlt: "معاينة الجولة المرئية لتصميم المشروع المعماري",
    videoUrl: null,
    durationLabel: "معاينة مرئية تجريبية",
  },
  finalCta: {
    headline: "ابدأ رحلتك نحو منزلك الجديد في بيئة تليق بطموحك.",
    description:
      "تواصل مع فريق الاستشارات العقارية للحصول على البروشور الكامل، ومخططات الوحدات، وأحدث عروض السداد التوضيحية.",
    primaryCta: "ابدأ رحلتك نحو منزلك الجديد",
    secondaryCta: "اطلب البروشور الآن",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1920&q=85",
    imageAlt: "لقطة مسائية فاخرة لمبنى سكني معماري بإضاءة دافئة",
  },
  contact: {
    phoneDisplay: "19XXX (رقم عرض تجريبي)",
    emailDisplay: "sales@aurelia-demo.example",
    salesCenterAddress:
      "مركز المبيعات التجريبي — محور التسعين، القاهرة الجديدة، مصر",
    workingHours: "يومياً من 10:00 صباحاً حتى 8:00 مساءً",
    socialLinks: [
      { id: "ig", platform: "Instagram", href: "#lead-form" },
      { id: "fb", platform: "Facebook", href: "#lead-form" },
      { id: "li", platform: "LinkedIn", href: "#lead-form" },
      { id: "yt", platform: "YouTube", href: "#virtual-tour" },
    ],
  },
  copyrightText:
    "© 2026 AURELIA RESIDENCES — قالب عرض عقاري تجريبي قابل للتخصيص. جميع الحقوق محفوظة.",
};