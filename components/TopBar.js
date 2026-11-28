import { PhoneIcon } from "./Icons";
import { site, displayPhone } from "@/lib/site";

// Slim bar above the header: "Open 24/7" badge + tap-to-call number.
const text = {
  ar: { badge: "نعمل 24/7", sub: "على مدار الساعة", call: "اتصل الآن" },
  en: { badge: "Open 24/7", sub: "every day, all day", call: "Call now" },
  ur: { badge: "24/7 دستیاب", sub: "دن رات، ہفتے کے سات دن", call: "ابھی کال کریں" },
};

export default function TopBar({ lang }) {
  const tx = text[lang] || text.ar;
  return (
    <div className="border-b border-white/10 bg-ink-2 text-white">
      <div className="container-x flex h-9 items-center justify-center gap-3 sm:justify-between text-xs font-semibold sm:text-[0.8rem]">
        <p className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wa opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-wa" />
          </span>
          <span className="font-extrabold text-wa">{tx.badge}</span>
          <span className="text-white/60 max-sm:hidden">· {tx.sub}</span>
        </p>
        <a href={`tel:${site.phone}`} className="flex items-center gap-2 max-sm:hidden text-ice transition hover:text-white" aria-label={`${tx.call} ${displayPhone()}`}>
          <PhoneIcon width={14} height={14} />
          <span className="max-sm:hidden">{tx.call}</span>
          <span dir="ltr" className="font-bold tracking-wide text-white">{displayPhone()}</span>
        </a>
      </div>
    </div>
  );
}
