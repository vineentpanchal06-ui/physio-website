"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";

import { navLinks, phoneLink, site, whatsappLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-3 lg:h-[76px]">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
        >
          <Logo />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700",
                isActive(link.href) && "bg-brand-50 text-brand-700",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={phoneLink}
            className="hidden items-center gap-2 rounded-lg px-2 py-2 text-sm font-bold text-ink transition-colors hover:text-brand-700 xl:flex"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {site.phoneDisplay}
          </a>

          <ButtonLink
            href={whatsappLink()}
            variant="whatsapp"
            size="sm"
            aria-label="Chat with us on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </ButtonLink>

          <ButtonLink href="/contact#enquiry" size="sm">
            Book a visit
          </ButtonLink>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <a
            href={phoneLink}
            aria-label={`Call ${site.phoneDisplay}`}
            className="hidden h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-ink transition-colors hover:border-brand-300 hover:bg-brand-50 min-[360px]:grid"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#0f8a4b] transition-colors hover:bg-emerald-100"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-ink transition-colors hover:border-brand-300 hover:bg-brand-50"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <div
        id="mobile-navigation"
        className={cn(
          "border-t border-slate-200 bg-white lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <Container className="max-h-[calc(100dvh-4rem)] overflow-y-auto py-4">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center rounded-xl px-3 text-base font-semibold text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700",
                  isActive(link.href) && "bg-brand-50 text-brand-700",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <ButtonLink
              href={phoneLink}
              variant="outline"
              size="lg"
              onClick={() => setOpen(false)}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call now
            </ButtonLink>
            <ButtonLink
              href={whatsappLink()}
              variant="whatsapp"
              size="lg"
              onClick={() => setOpen(false)}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-500">
            Home visits by appointment · {site.hoursShort}
            <br />
            {site.areasLine}
          </p>
        </Container>
      </div>
    </header>
  );
}
