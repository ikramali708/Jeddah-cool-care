import { WhatsAppIcon } from "./Icons";
import { waLink } from "@/lib/site";

// Desktop: floating WhatsApp button (phones use the bottom tab bar in MobileNav).
// On hover a label appears in the visitor's current language ("Contact us on WhatsApp").
export default function FloatingContact({ t }) {
  const wa = waLink(t.messages.generic);
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contactWhatsapp}
      title={t.contactWhatsapp}
      className="group fixed bottom-6 end-6 z-40 hidden lg:block"
    >
      <span className="wa-pulse relative grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-xl transition group-hover:scale-110">
        <WhatsAppIcon width={30} height={30} />
      </span>
      <span
        className="pointer-events-none absolute end-full top-1/2 me-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-bold text-white opacity-0 shadow-xl ring-1 ring-white/15 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        aria-hidden="true"
      >
        {t.contactWhatsapp}
      </span>
    </a>
  );
}
