import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import ReviewsSlider from "@/components/ReviewsSlider";
import { notFound } from "next/navigation";
import { ui, hasLocale, pick } from "@/lib/i18n";
import { site, services, areas, reviews, waLink, telLink } from "@/lib/site";
import { faqJsonLd } from "@/lib/seo";
import { Snowfall, SectionHead, ServiceCard, Faq } from "@/components/Parts";
import ContactForm from "@/components/ContactForm";
import { PhoneIcon, WhatsAppIcon, ArrowIcon, StarIcon, PinIcon, ServiceIcon, ClockIcon, CheckIcon } from "@/components/Icons";

const trustIcons = [ClockIcon, CheckIcon, (p) => <ServiceIcon name="install" {...p} />, StarIcon];

export default async function Home({ params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = ui[lang];
  const wa = waLink(t.messages.generic);
  const bySlug = (slug) => services.find((x) => x.slug === slug)[lang];
  const homeFaqs = [
    ...bySlug("ac-repair").faqs,
    ...bySlug("ac-gas-charging").faqs.slice(0, 1),
    ...bySlug("ac-cleaning").faqs.slice(0, 1),
    ...bySlug("refrigerator-repair").faqs.slice(0, 1),
  ];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <Snowfall />
        <div className="container-x relative grid items-center gap-8 pb-12 pt-7 sm:gap-10 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-ice">
              <PinIcon width={16} height={16} />
              {t.hero.badge}
            </span>
            <h1 className="rise-2 mt-5 text-[2rem] font-extrabold leading-[1.18] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {t.hero.title}
            </h1>
            <p className="rise-3 mt-5 max-w-xl text-lg leading-relaxed text-white/75">{t.hero.subtitle}</p>

            <div className="rise-3 mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
              <a href={wa} target="_blank" rel="noopener noreferrer" title={t.contactWhatsapp} className="btn btn-wa">
                <WhatsAppIcon width={20} height={20} />
                {t.getQuote}
              </a>
              <a href={telLink} className="btn btn-ghost">
                <PhoneIcon width={18} height={18} />
                {t.call}
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/85">
              {t.hero.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-ice" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="max-lg:mt-8 lg:order-none lg:-mt-10">
            <HeroVisual lang={lang} />
          </div>
        </div>
      </section>

      {/* ---------------- TRUST BAR ---------------- */}
      <section className="relative z-10 -mt-8">
        <div className="container-x">
          <div className="card reveal grid grid-cols-2 gap-px overflow-hidden bg-line shadow-xl shadow-sky/10 lg:grid-cols-4">
            {t.trust.map((x, i) => {
              const Icon = trustIcons[i];
              return (
                <div key={x.t} className="flex gap-3 bg-white p-4 max-sm:flex-col sm:items-center sm:gap-4 sm:p-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-ice/25 to-sky/25 text-sky max-sm:h-11 max-sm:w-11">
                    <Icon width={24} height={24} />
                  </span>
                  <div>
                    <p className="font-extrabold text-ink max-sm:text-[0.95rem]">{x.t}</p>
                    <p className="mt-0.5 text-sm leading-snug text-slate-600 max-sm:text-[0.8rem]">{x.d}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="bg-dots py-10 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow={t.servicesSection.eyebrow} title={t.servicesSection.title} subtitle={t.servicesSection.subtitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} lang={lang} service={s} moreLabel={t.servicesSection.more} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- QUICK BOOKING ---------------- */}
      <section className="bg-snow py-10 sm:py-20">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <span className="eyebrow">{pick(lang, { ar: "احجز الآن", en: "Book now", ur: "ابھی بک کریں" })}</span>
            <h2 className="mt-2 text-[1.65rem] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
              {pick(lang, { ar: "احجز فنياً في أقل من دقيقة", en: "Book a technician in under a minute", ur: "ایک منٹ سے کم میں ٹیکنیشن بک کریں" })}
            </h2>
            <span className="section-bar" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {pick(lang, {
                ar: "اكتب اسمك ورقم جوالك ووصف المشكلة، وسيفتح واتساب برسالة جاهزة للإرسال. نرد عليك بسرعة ونحدد موعد الزيارة.",
                en: "Enter your name, phone number and the problem. WhatsApp opens with your message ready to send, and we reply quickly to confirm the visit.",
                ur: "اپنا نام، فون نمبر اور مسئلہ لکھیں۔ واٹس ایپ آپ کے تیار پیغام کے ساتھ کھل جائے گا اور ہم جلد جواب دے کر وزٹ کا وقت طے کریں گے۔",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telLink} className="btn btn-call">
                <PhoneIcon width={20} height={20} />
                {t.call}
              </a>
            </div>
          </div>
          <ContactForm
            lang={lang}
            t={t}
            brand={site.name[lang]}
            whatsapp={site.whatsapp}
            services={services.map((x) => x[lang].title.replace(/ in Jeddah| في جدة/, ""))}
          />
        </div>
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="bg-snow py-10 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">{t.why.eyebrow}</span>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.why.title}</h2>
            <div className="mt-8 space-y-5">
              {t.why.items.map(([h, d], i) => (
                <div key={h} className="reveal flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink font-extrabold text-ice">{i + 1}</span>
                  <div>
                    <h3 className="font-extrabold">{h}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
            <Snowfall />
            <div className="relative">
              <span className="eyebrow">{t.process.eyebrow}</span>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.process.title}</h2>
              <ol className="mt-8 space-y-7">
                {t.process.steps.map(([h, d], i) => (
                  <li key={h} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-ice to-sky text-lg font-extrabold text-ink">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-extrabold">{h}</h3>
                      <p className="mt-1 text-sm text-white/70">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- STATS BAND (real numbers from our own data) ---------------- */}
      <section className="hero-bg relative overflow-hidden py-12 text-white sm:py-14">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <dl className="grid grid-cols-2 gap-y-8 text-center lg:grid-cols-4">
            {[
              ["24/7", pick(lang, { ar: "على مدار الساعة", en: "Always available", ur: "دن رات دستیاب" })],
              [String(areas.length), pick(lang, { ar: "حياً نخدمه في جدة", en: "Jeddah areas covered", ur: "جدہ کے علاقوں میں خدمت" })],
              [String(services.length), pick(lang, { ar: "خدمات متخصصة", en: "Specialist services", ur: "ماہر خدمات" })],
              ["3", pick(lang, { ar: "لغات للتواصل", en: "Languages spoken", ur: "زبانوں میں رابطہ" })],
            ].map(([n, label], i) => (
              <div key={label} className={`px-3 ${i % 2 === 1 ? "border-s border-white/15" : ""} lg:border-s lg:border-white/15 lg:first:border-s-0`}>
                <dt className="stat-number text-4xl font-extrabold sm:text-5xl" dir="ltr">{n}</dt>
                <dd className="mt-2 text-sm font-semibold text-white/75">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- AREAS ---------------- */}
      <section className="bg-fade py-10 sm:py-20">
        <div className="container-x">
          <SectionHead eyebrow={t.areasSection.eyebrow} title={t.areasSection.title} subtitle={t.areasSection.subtitle} />
          <div className="flex flex-wrap justify-center gap-3">
            {areas.slice(0, 16).map((a) => (
              <Link key={a.slug} href={`/${lang}/areas/${a.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:border-ice hover:text-sky">
                <PinIcon width={16} height={16} className="text-sky" />
                {a[lang]}
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href={`/${lang}/areas`} className="btn btn-outline">
              {t.areasSection.all}
              <ArrowIcon width={18} height={18} className="rtl:rotate-180" />
            </Link>
          </div>
          <div className="card mx-auto mt-10 max-w-4xl overflow-hidden shadow-xl shadow-sky/10">
            <iframe
              title={pick(lang, { ar: "خريطة جدة", en: "Map of Jeddah", ur: "جدہ کا نقشہ" })}
              src="https://www.google.com/maps?q=Jeddah,+Saudi+Arabia&z=11&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 sm:h-80"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white px-5 py-3">
              <span className="flex items-center gap-2 text-sm font-bold text-ink">
                <PinIcon width={18} height={18} className="text-sky" />
                {pick(lang, { ar: "جدة، المملكة العربية السعودية", en: "Jeddah, Saudi Arabia", ur: "جدہ، سعودی عرب" })}
              </span>
              <a href="https://www.google.com/maps/search/?api=1&query=Jeddah+Saudi+Arabia" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-sky hover:underline">
                {pick(lang, { ar: "افتح في خرائط جوجل", en: "Open in Google Maps", ur: "گوگل میپس میں کھولیں" })}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- REVIEWS (only when real reviews exist) ---------------- */}
      {reviews.length > 0 && (
        <section className="bg-snow py-10 sm:py-20">
          <div className="container-x">
            <SectionHead eyebrow={t.reviewsSection.eyebrow} title={t.reviewsSection.title} />
            <ReviewsSlider
              reviews={reviews}
              lang={lang}
              rtl={lang !== "en"}
              labels={{
                label: t.reviewsSection.title,
                prev: pick(lang, { ar: "السابق", en: "Previous", ur: "پچھلا" }),
                next: pick(lang, { ar: "التالي", en: "Next", ur: "اگلا" }),
              }}
            />
          </div>
        </section>
      )}

      {/* ---------------- ABOUT (keyword-rich intro for search engines and visitors) ---------------- */}
      <section className="py-10 sm:py-20">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
            {pick(lang, {
              ar: "صيانة مكيفات وأجهزة منزلية في جدة",
              en: "AC & home appliance service in Jeddah",
              ur: "جدہ میں اے سی اور گھریلو آلات کی سروس",
            })}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
            <p>
              {pick(lang, {
                ar: "مهران للتبريد والتكييف فريق متخصص في تصليح المكيفات في جدة: تصليح مكيفات، شحن فريون، غسيل وتنظيف المكيفات، وتركيب ونقل المكيفات بجميع أنواعها، سبليت وشباك وكاسيت ومركزي. كما نصلح الثلاجات والفريزرات والغسالات الأوتوماتيك في منزلك أو فيلتك أو محلك.",
                en: "Mehran Cooling & AC is a team of specialists in AC repair in Jeddah: AC repair, gas charging, AC cleaning, and installation and relocation of every type of AC, including split, window, cassette and central units. We also repair refrigerators, freezers and automatic washing machines at your home, villa or shop.",
                ur: "مہران کولنگ اینڈ اے سی جدہ میں اے سی کی مرمت کے ماہرین کی ٹیم ہے: اے سی کی مرمت، گیس چارجنگ، اے سی کی صفائی، اور ہر قسم کے اے سی، اسپلٹ، ونڈو، کیسٹ اور سینٹرل، کی انسٹالیشن اور منتقلی۔ ہم آپ کے گھر، ولا یا دکان میں فریج، فریزر اور آٹومیٹک واشنگ مشین کی مرمت بھی کرتے ہیں۔",
              })}
            </p>
            <p>
              {pick(lang, {
                ar: "نخدم جميع أحياء جدة، ومنها الحمراء والروضة والصفا وأبحر والنسيم والسلامة والمروة والرحاب. راسلنا على واتساب أو اتصل بنا، ونحرص على إرسال الفني في نفس اليوم في معظم الحالات، ونؤكد لك السعر قبل البدء بأي إصلاح.",
                en: "We serve every area of Jeddah, including Al Hamra, Al Rawdah, Al Safa, Obhur, Al Naseem, Al Salamah, Al Marwah and Al Rehab. Message us on WhatsApp or call, and in most cases we aim to send a technician the same day, with the price confirmed before any repair begins.",
                ur: "ہم جدہ کے تمام علاقوں میں خدمات دیتے ہیں، جن میں الحمراء، الروضہ، الصفا، ابحر، النسیم، السلامہ، المروہ اور الرحاب شامل ہیں۔ واٹس ایپ پر پیغام کریں یا کال کریں، زیادہ تر صورتوں میں ہم اسی دن ٹیکنیشن بھیجنے کی کوشش کرتے ہیں اور مرمت سے پہلے قیمت طے کرتے ہیں۔",
              })}
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="bg-snow py-10 sm:py-20">
        <div className="container-x max-w-3xl">
          <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <Faq items={homeFaqs} />
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="hero-bg relative overflow-hidden py-16 text-white">
        <Snowfall />
        <div className="container-x relative text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">{t.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">{t.cta.subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" title={t.contactWhatsapp} className="btn btn-wa">
              <WhatsAppIcon width={20} height={20} />
              {t.whatsapp}
            </a>
            <a href={telLink} className="btn btn-call">
              <PhoneIcon width={18} height={18} />
              {t.call}
            </a>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(homeFaqs)) }} />
    </>
  );
}

/* Hero photo card: framed, glowing slider of the 3 photos in /public/images (1.jpg, 2.jpg, 3.jpg) */
function HeroVisual({ lang }) {
  const alt = pick(lang, {
    ar: "فريق مهران للتبريد والتكييف مع سيارة الخدمة وأجهزة المكيفات والثلاجات في جدة",
    en: "Mehran Cooling & AC technicians with their service truck, AC unit and refrigerator in Jeddah",
    ur: "مہران کولنگ اینڈ اے سی کے ٹیکنیشن سروس ٹرک، اے سی اور فریج کے ساتھ جدہ میں",
  });
  // slides: only the 3 photos 1.jpg, 2.jpg, 3.jpg
  const slides = [
    { src: "/images/1.jpg", alt, position: "object-[58%_50%]" },
    {
      src: "/images/2.jpg",
      alt: pick(lang, {
        ar: "فنيو مهران للتبريد والتكييف ينزلون وحدة مكيف خارجية من سيارة الخدمة في جدة",
        en: "Mehran Cooling & AC technicians unloading an AC outdoor unit from the service truck in Jeddah",
        ur: "مہران کولنگ اینڈ اے سی کے ٹیکنیشن جدہ میں سروس ٹرک سے اے سی کا آؤٹ ڈور یونٹ اتارتے ہوئے",
      }),
    },
    {
      src: "/images/3.jpg",
      alt: pick(lang, {
        ar: "فني مهران للتبريد والتكييف يركّب مكيف سبليت داخل منزل في جدة",
        en: "Mehran Cooling & AC technician installing a split AC inside a home in Jeddah",
        ur: "مہران کولنگ اینڈ اے سی کا ٹیکنیشن جدہ میں گھر کے اندر اسپلٹ اے سی انسٹال کرتے ہوئے",
      }),
    },
  ];
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* glow + offset frame */}
      <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-ice/30 via-sky/10 to-transparent blur-2xl max-md:hidden" aria-hidden="true" />
      <div className="absolute -bottom-3 -end-3 h-full w-full rounded-[2rem] border border-ice/30" aria-hidden="true" />

      <div className="floaty relative">
        <HeroCarousel
          slides={slides}
          rtl={lang !== "en"}
          labels={{
            carousel: pick(lang, { ar: "صور أعمالنا", en: "Photos of our work", ur: "ہمارے کام کی تصاویر" }),
            prev: pick(lang, { ar: "السابق", en: "Previous", ur: "پچھلی" }),
            next: pick(lang, { ar: "التالي", en: "Next", ur: "اگلی" }),
            slide: pick(lang, { ar: "صورة", en: "Slide", ur: "تصویر" }),
          }}
        >
        <div className="absolute -bottom-4 start-4 rounded-2xl border border-white/20 bg-ink/70 px-5 py-3 shadow-xl backdrop-blur-md">
          <p className="text-xs text-white/60">{pick(lang, { ar: "نخدم", en: "Serving", ur: "خدمات" })}</p>
          <p className="font-extrabold text-white">{pick(lang, { ar: "جدة", en: "Jeddah", ur: "جدہ" })}</p>
        </div>
        <div className="absolute -top-4 end-4 flex items-center gap-2 rounded-2xl border border-white/20 bg-ink/70 px-4 py-3 shadow-xl backdrop-blur-md">
          <ServiceIcon name="ac" width={22} height={22} className="text-ice" />
          <span className="text-sm font-bold text-white">{pick(lang, { ar: "مكيفات • ثلاجات • غسالات", en: "AC • Fridge • Washer", ur: "اے سی • فریج • واشنگ مشین" })}</span>
        </div>
        </HeroCarousel>
      </div>
    </div>
  );
}
