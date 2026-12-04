import type { LucideIcon } from "lucide-react";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { EnquiryPanel } from "@/components/forms/EnquiryPanel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { phoneLink, site, whatsappLink } from "@/content/site";

type ContactMethod = {
  label: string;
  value: string;
  note: string;
  href: string;
  icon: LucideIcon;
  tone: "brand" | "whatsapp";
  external?: boolean;
};

const contactMethods: ContactMethod[] = [
  {
    label: "Call us",
    value: site.phoneDisplay,
    note: "Fastest for a quick question",
    href: phoneLink,
    icon: Phone,
    tone: "brand",
  },
  {
    label: "WhatsApp",
    value: "Chat with us",
    note: "Send your location or reports",
    href: whatsappLink(),
    icon: MessageCircle,
    tone: "whatsapp",
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    note: "For non-urgent enquiries",
    href: `mailto:${site.email}`,
    icon: Mail,
    tone: "brand",
  },
];

const nextSteps = [
  "We call you back to understand your concern.",
  "We confirm whether a home visit is suitable.",
  "We agree on a time that works for you.",
];

export function ContactBookingSection() {
  return (
    <section
      id="book"
      className="scroll-mt-24 border-b border-slate-100 bg-[#f4f8fd] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Contact & book appointment"
          title="Tell us what you need. We will call you back."
          description="Share your main concern and your area in Delhi or Gurugram. We will confirm availability, answer your questions and arrange a convenient home visit."
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div className="order-2 min-w-0 lg:order-1">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactMethods.map((method) => {
                const Icon = method.icon;

                return (
                  <a
                    key={method.label}
                    href={method.href}
                    {...(method.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition duration-200 hover:border-brand-200 hover:shadow-[0_18px_45px_-30px_rgba(15,42,67,0.35)]"
                  >
                    <span
                      className={
                        method.tone === "whatsapp"
                          ? "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#0f8a4b]"
                          : "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
                      }
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                        {method.label}
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-bold text-ink group-hover:text-brand-700">
                        {method.value}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-slate-500">
                        {method.note}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
              <dl className="grid gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-ink">Appointment hours</dt>
                    <dd className="mt-1 leading-6 text-slate-600">
                      {site.hours}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-ink">Service areas</dt>
                    <dd className="mt-1 leading-6 text-slate-600">
                      {site.areasLine} · Home visits only
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-4 rounded-2xl border border-brand-100 bg-white p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-ink">
                <ShieldCheck
                  className="h-4 w-4 text-brand-600"
                  aria-hidden="true"
                />
                What happens next
              </p>
              <ol className="mt-3 space-y-2.5">
                {nextSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                  >
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-[11px] font-extrabold text-brand-700">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
                No payment is taken through this website.
              </p>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2">
            <EnquiryPanel heading="Book your home visit" />
          </div>
        </div>
      </Container>
    </section>
  );
}
