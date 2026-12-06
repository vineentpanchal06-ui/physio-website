import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";

import { areas } from "@/content/areas";
import { navLinks, phoneLink, site, whatsappLink } from "@/content/site";
import { services } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

// Evaluated once per server start / static build instead of on every render.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
            >
              <Logo />
            </Link>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              One-to-one physiotherapy at home for back, neck and knee pain,
              sports injuries, post-surgery recovery and senior mobility.
            </p>

            <p className="mt-4 text-sm font-semibold text-ink">
              {site.hours}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/about#${service.slug}`}
                    className="text-sm text-slate-600 transition-colors hover:text-brand-700"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Areas
            </h2>
            <ul className="mt-4 space-y-2.5">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href="/about#areas"
                    className="text-sm text-slate-600 transition-colors hover:text-brand-700"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-brand-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Contact
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={phoneLink}
                  className="flex items-start gap-2.5 text-sm text-slate-600 transition-colors hover:text-brand-700"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-slate-600 transition-colors hover:text-brand-700"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0f8a4b]"
                    aria-hidden="true"
                  />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 break-all text-sm text-slate-600 transition-colors hover:text-brand-700"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  {site.email}
                </a>
              </li>
            </ul>

            <p className="mt-5 text-xs leading-5 text-slate-500">
              {site.areasLine}
              <br />
              Home visits by appointment only.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs leading-5 text-slate-500 sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-col items-start gap-2 sm:max-w-xl sm:items-end">
            <nav aria-label="Legal" className="flex items-center gap-4">
              <Link
                href="/privacy-policy"
                className="font-semibold transition-colors hover:text-brand-700"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="font-semibold transition-colors hover:text-brand-700"
              >
                Terms &amp; Conditions
              </Link>
            </nav>
            <p className="sm:text-right">
              General information only. This website is not a substitute for
              medical advice, diagnosis or treatment. Please consult a qualified
              doctor for medical concerns.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
