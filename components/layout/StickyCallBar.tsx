import { MessageCircle, Phone } from "lucide-react";

import { phoneLink, site, whatsappLink } from "@/content/site";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_-12px_rgba(15,42,67,0.3)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={phoneLink}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-4 text-sm font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call now
        </a>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${site.shortName} on WhatsApp`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0f8a4b] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0c703d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
