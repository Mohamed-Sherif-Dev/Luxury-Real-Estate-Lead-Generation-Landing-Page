import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0d1f18",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "AURELIA RESIDENCES | أوريليا ريزيدنسز — القاهرة الجديدة",
  description:
    "اكتشف تجربة سكنية فاخرة في القاهرة الجديدة تجمع بين التصميم المعماري الراقي، والمساحات المتناغمة، والموقع الاستراتيجي. نموذج عرض عقاري فاخر قابل للتخصيص.",
  keywords: [
    "Aurelia Residences",
    "أوريليا ريزيدنسز",
    "عقارات فاخرة",
    "القاهرة الجديدة",
    "كمبوند سكني فاخر",
    "شقق فاخرة",
    "فلل",
    "خطط سداد مرنة",
  ],
  openGraph: {
    title: "AURELIA RESIDENCES | حياة استثنائية تبدأ من اختيارك الصحيح",
    description:
      "تجربة سكنية فاخرة في قلب القاهرة الجديدة بتصميم معماري متفرد وخطط سداد مرنة.",
    type: "website",
    locale: "ar_EG",
    siteName: "AURELIA RESIDENCES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${cormorantGaramond.variable}`}
    >
      <body className="min-h-screen bg-ivory-100 text-charcoal-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}