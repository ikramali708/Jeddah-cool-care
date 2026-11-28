"use client";

import { useEffect, useState } from "react";
import { ChevronIcon } from "./Icons";

// Round "back to top" button: appears after scrolling down a bit.
// On phones it floats just above the bottom tab bar, on desktop above the WhatsApp button.
export default function BackToTop({ lang }) {
  const [show, setShow] = useState(false);
  const label = { ar: "العودة للأعلى", en: "Back to top", ur: "اوپر جائیں" }[lang] || "Back to top";

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      className={`fixed end-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-ink/85 text-ice shadow-xl backdrop-blur-md transition duration-300 hover:bg-ice hover:text-ink active:scale-90 focus-visible:outline-2 focus-visible:outline-ice lg:bottom-24 lg:end-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ChevronIcon width={24} height={24} className="rotate-180" />
    </button>
  );
}
