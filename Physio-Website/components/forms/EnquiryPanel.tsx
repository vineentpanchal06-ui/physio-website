import { Phone, ShieldCheck } from "lucide-react";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { phoneLink, whatsappLink } from "@/content/site";
import { cn } from "@/lib/utils";

export function EnquiryPanel({
  heading = "Request a home visit",
  description = "Share a few details and we will call you back to confirm a suitable time.",
  className,
}: {
  heading?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      id="enquiry"
      className={cn("w-full min-w-0 scroll-mt-28", className)}
    >
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_70px_-35px_rgba(15,42,67,0.45)] sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-900/20">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold tracking-[-0.02em] text-ink">
              {heading}
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
          </div>
        </div>

        <EnquiryForm />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
          <span className="text-slate-500">Prefer to talk?</span>
          <div className="flex items-center gap-4">
            <a
              href={phoneLink}
              className="font-bold text-ink hover:text-brand-700"
            >
              Call
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0f8a4b] hover:text-[#0c703d]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs leading-5 text-slate-500">
        <ShieldCheck
          className="h-4 w-4 shrink-0 text-slate-400"
          aria-hidden="true"
        />
        Your enquiry is private and stored securely. We never share your details.
      </p>
    </div>
  );
}
