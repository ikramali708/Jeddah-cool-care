import { Plus_Jakarta_Sans, Cairo, Noto_Nastaliq_Urdu } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import BackToTop from "@/components/BackToTop";
import MobileNav from "@/components/MobileNav";
import TopBar from "@/components/TopBar";
import PwaRegister from "@/components/PwaRegister";
import WelcomeVoice from "@/components/WelcomeVoice";
import { hasLocale, dirOf, ui, LOCALES } from "@/lib/i18n";
import { site, telLink, waLink, areas, services } from "@/lib/site";
import { buildMetadata, localBusinessJsonLd, websiteJsonLd } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });

const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-urdu", display: "swap", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport = {
  themeColor: "#061b33",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = {
    ar: `صيانة وتصليح مكيفات في جدة | فني مكيفات وثلاجات وغسالات - ${site.name.ar}`,
    en: `AC Repair in Jeddah | AC, Fridge & Washer Technician - ${site.name.en}`,
    ur: `جدہ میں اے سی کی مرمت | اے سی، فریج اور واشنگ مشین ٹیکنیشن - ${site.name.ur}`,
  }[lang];
  const description = {
    ar: "فني مكيفات في جدة: تصليح وصيانة مكيفات، شحن فريون، غسيل وتركيب مكيفات، تصليح ثلاجات وغسالات. فنيون محترفون وزيارة في نفس اليوم والسعر قبل البدء. اتصل أو راسلنا على واتساب.",
    en: "AC technician in Jeddah: AC repair, gas charging, cleaning and installation, plus fridge and washing machine repair. Same-day visits, price before we start. Call or WhatsApp.",
    ur: "جدہ میں اے سی کی مرمت، گیس چارجنگ، انسٹالیشن و مینٹیننس، فریج اور واشنگ مشین کی مرمت۔ اسی دن پہنچنے والے ماہر ٹیکنیشن، کال کریں یا واٹس ایپ پر پیغام بھیجیں۔",
  }[lang];
  return {
    metadataBase: new URL(site.url),
    ...buildMetadata({ lang, title, description }),
    title: { default: title, template: `%s | ${site.name[lang]}` },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    ...(site.googleVerification ? { verification: { google: site.googleVerification } } : {}),
    icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icons/favicon-48.png", sizes: "48x48", type: "image/png" }, { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/icons/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: site.name[lang], statusBarStyle: "black-translucent" },
    formatDetection: { telephone: false },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = ui[lang];

  return (
    <html lang={lang} dir={dirOf(lang)} className={`${jakarta.variable} ${cairo.variable} ${nastaliq.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">{{ ar: "تخطي إلى المحتوى", en: "Skip to content", ur: "مواد پر جائیں" }[lang]}</a>
        <TopBar lang={lang} />
        <Header lang={lang} t={t} brand={site.name[lang]} phone={telLink} wa={waLink(t.messages.generic)} />
        <main id="main" className="flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">{children}</main>
        <Footer lang={lang} t={t} />
        <FloatingContact t={t} />
        <BackToTop lang={lang} />
        <MobileNav lang={lang} t={t} wa={waLink(t.messages.generic)} />
        <PwaRegister />
        <WelcomeVoice />
        {site.gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(lang, areas, services)) }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd(lang)) }} />
      </body>
    </html>
  );
}
