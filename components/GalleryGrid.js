import Image from "next/image";
import { ServiceIcon } from "./Icons";

// Simple gallery grid: photos are display-only (no click / full-screen view).
export default function GalleryGrid({ items, lang, labels }) {
  return (
    <div className="container-x grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((it, i) => {
        if (it.placeholder) {
          return (
            <div
              key={i}
              className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-sky/40 bg-gradient-to-br from-snow to-white p-4 text-center"
            >
              <div>
                <ServiceIcon name={it.icon} width={34} height={34} className="mx-auto text-sky/70" />
                <p className="mt-3 text-sm font-bold text-ink/70">{it.label}</p>
                <p className="text-xs text-slate-400">{labels.placeholder}</p>
              </div>
            </div>
          );
        }
        return (
          <div key={it.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={it.src}
              alt={it.alt[lang]}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}
