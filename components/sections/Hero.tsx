import { ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";

import { EnquiryPanel } from "@/components/forms/EnquiryPanel";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { phoneLink, site, whatsappLink } from "@/content/site";

const assurances = [
  "Qualified physiotherapist",
  "One-to-one sessions",
  "Home visits by appointment",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-50/80 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-64 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl"
      />

      <Container className="relative py-10 sm:py-14 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:gap-16">
          <div className="min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-3 text-xs font-bold text-brand-800 shadow-sm sm:px-4">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Home physiotherapy in Delhi and Gurugram
            </div>

            <h1 className="mt-5 text-balance text-[2rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink min-[380px]:text-4xl sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Physiotherapy <span className="text-brand-600">at home</span> in
              Delhi and Gurugram
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              One-to-one, evidence-based care for back, neck and knee pain,
              sports injuries, post-surgery recovery and senior mobility — in
              the comfort of your own home.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                href="#enquiry"
                size="lg"
                className="w-full sm:w-auto"
              >
                Book a home visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={whatsappLink()}
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </ButtonLink>
            </div>

            <a
              href={phoneLink}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-700"
            >
              <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
              Or call {site.phoneDisplay}
            </a>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
              {assurances.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-50">
                    <Check
                      className="h-3.5 w-3.5 text-brand-700"
                      aria-hidden="true"
                    />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-500">
              <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {site.hours} · Home visits by appointment
            </p>
          </div>

          <EnquiryPanel />
        </div>
      </Container>
    </section>
  );
}
