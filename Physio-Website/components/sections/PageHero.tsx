import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { phoneLink, site, whatsappLink } from "@/content/site";

export function PageHero({
  eyebrow,
  title,
  description,
  enquiryHref,
  breadcrumb,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  enquiryHref: string;
  breadcrumb: string;
}) {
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

      <Container className="relative py-10 sm:py-14 lg:py-18">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
          <Link
            href="/"
            className="rounded transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
          >
            Home
          </Link>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            /
          </span>
          <span className="text-slate-700">{breadcrumb}</span>
        </nav>

        <div className="mt-7 max-w-3xl min-w-0">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            <span className="h-px w-6 bg-brand-400" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1 className="mt-4 text-balance text-[2rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink min-[380px]:text-4xl sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            {description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={enquiryHref} size="lg" className="w-full sm:w-auto">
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

          <div className="mt-6 flex flex-col gap-2.5 text-xs font-medium text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <a
              href={phoneLink}
              className="inline-flex items-center gap-2 rounded transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
            >
              <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
              Call {site.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {site.areasLine}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-600" aria-hidden="true" />
              {site.hoursShort}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
