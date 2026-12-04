import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navLinks, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you were looking for could not be found. Visit the homepage, About & Services, or Contact & Book Appointment.",
};

export default function NotFound() {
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

      <Container className="relative flex flex-col items-center py-16 text-center sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
          Error 404
        </p>

        <p
          aria-hidden="true"
          className="mt-3 text-6xl font-extrabold tracking-[-0.04em] text-brand-600 sm:text-7xl"
        >
          404
        </p>

        <h1 className="mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
          This page could not be found.
        </h1>

        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
          The link may be out of date, or the page may have moved. Services and
          service areas now live on the About &amp; Services page, and booking
          is on the Contact page.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink
            href="/contact#enquiry"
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

        <nav
          aria-label="Site pages"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded transition-colors hover:text-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
