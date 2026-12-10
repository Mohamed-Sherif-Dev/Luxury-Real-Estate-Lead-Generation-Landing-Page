import type { AmenityItem, GalleryCategory, GalleryItem } from "@/types/project";

export const AMENITIES_DATA: AmenityItem[] = [
  {
    id: "gardens",
    title: "حدائق ومسطحات خضراء",
    description:
      "أكثر من ثلاثة أرباع مساحة المشروع مخصصة للحدائق المنسقة واللاندسكيب الهادئ.",
    icon: "trees",
  },
  {
    id: "pools",
    title: "مسابح ومسطحات مائية",
    description:
      "مسابح مصممة بعناية للكبار والأطفال مع جلسات استرخاء محيطة بالطبيعة.",
    icon: "waves",
  },
  {
    id: "fitness",
    title: "مركز لياقة بدنية وسبا",
    description:
      "نادٍ صحي مجهز بأحدث الأجهزة الرياضية مع غرف استشفاء وساونا.",
    icon: "dumbbell",
  },
  {
    id: "clubhouse",
    title: "كلوب هاوس خاص بالسكان",
    description:
      "مساحة اجتماعية راقية لاستقبال الضيوف، والاجتماعات الهادئة، والفعاليات العائلية.",
    icon: "building",
  },
  {
    id: "walking",
    title: "مسارات للمشي والجري",
    description:
      "ممرات مخصصة للمشي وركوب الدراجات بعيدة تماماً عن حركة السيارات.",
    icon: "footprints",
  },
  {
    id: "kids",
    title: "مناطق ألعاب آمنة للأطفال",
    description:
      "مساحات ترفيهية مصممة بأعلى معايير الأمان وسط إطلالات مفتوحة للأهل.",
    icon: "sparkles",
  },
  {
    id: "security",
    title: "أنظمة أمن وحراسة 24/7",
    description:
      "بوابات إلكترونية، كاميرات مراقبة ذكية، وفريق أمني مدرب على مدار الساعة.",
    icon: "shield",
  },
  {
    id: "parking",
    title: "مواقف سيارات تحت الأرض",
    description:
      "جراجات منظمة تحت المباني للحفاظ على الهدوء البصري وسلامة المشاة.",
    icon: "car",
  },
  {
    id: "commercial",
    title: "منطقة خدمات تجارية منتقاة",
    description:
      "مقاهٍ راقية وخدمات يومية أساسية على أطراف المشروع لتسهيل حياتك اليومية.",
    icon: "store",
  },
];

export const GALLERY_FILTERS: Array<{
  id: GalleryCategory;
  label: string;
}> = [
  { id: "all", label: "جميع الصور" },
  { id: "exterior", label: "العمارة الخارجية" },
  { id: "interior", label: "التصميم الداخلي" },
  { id: "landscape", label: "الحدائق والمسابح" },
  { id: "amenities", label: "المرافق والكلوب هاوس" },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    category: "exterior",
    categoryLabel: "العمارة الخارجية",
    title: "واجهات معمارية معاصرة",
    caption: "تناغم الحجر الطبيعي والزجاج مع الإضاءة المسائية الدافئة",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "واجهة معمارية حديثة محاطة بحدائق وممرات مضاءة",
  },
  {
    id: "gal-2",
    category: "interior",
    categoryLabel: "التصميم الداخلي",
    title: "غرف معيشة رحبة",
    caption: "أسقف مرتفعة وإضاءة طبيعية تمنح شعوراً بالاتساع والهدوء",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    alt: "غرفة معيشة فاخرة بألوان دافئة وأثاث عصري",
  },
  {
    id: "gal-3",
    category: "landscape",
    categoryLabel: "الحدائق والمسابح",
    title: "مسابح وحدائق خاصة",
    caption: "توزيع مدروس للمسطحات المائية وسط مساحات خضراء مفتوحة",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    alt: "مسبح فاخر أمام فيلا سكنية محاط بالأشجار",
  },
  {
    id: "gal-4",
    category: "interior",
    categoryLabel: "التصميم الداخلي",
    title: "أجنحة نوم هادئة",
    caption: "تشطيبات دافئة وتفاصيل فندقية تضمن أقصى درجات الراحة",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    alt: "غرفة نوم رئيسية بتصميم فاخر وإضاءة هادئة",
  },
  {
    id: "gal-5",
    category: "amenities",
    categoryLabel: "المرافق والكلوب هاوس",
    title: "لاونج الكلوب هاوس",
    caption: "مساحات استقبال واسترخاء حصرية لمجتمع السكان",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    alt: "صالة استقبال فاخرة داخل الكلوب هاوس",
  },
  {
    id: "gal-6",
    category: "exterior",
    categoryLabel: "العمارة الخارجية",
    title: "إطلالات مسائية راقية",
    caption: "تصميم إضاءة معمارية يبرز تفاصيل المباني ليلاً",
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    alt: "مبنى سكني فاخر بإضاءة مسائية دافئة",
  },
];