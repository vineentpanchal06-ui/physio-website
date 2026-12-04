import { ArrowRight, Check, CheckCircle2 } from "lucide-react";

import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const atAGlance = [
  "One-to-one home visits",
  "Back, neck, knee and sports rehab",
  "Post-surgery and senior mobility",
  "Appointments Monday to Saturday",
];

const approach = [
  "A full assessment in your own home",
  "Hands-on treatment and guided exercise",
  "A simple plan you can follow between visits",
  "Honest advice on when to see a doctor",
];

export function AboutSection({
  enquiryHref = "/contact#enquiry",
  servicesHref = "/about#services",
}: {
  enquiryHref?: string;
  servicesHref?: string;
} = {}) {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-slate-100 bg-[#f4f8fd] py-16 sm:py-20 lg:py-24"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Replace this panel with a real photo when one is available. */}
        <div className="relative order-2 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 p-6 text-white shadow-[0_30px_80px_-40px_rgba(17,54,112,0.7)] sm:p-8 lg:order-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-56 w-56 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-400/10 blur-2xl"
          />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
              Your physiotherapist
            </p>

            <div className="mt-5 flex items-center gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-xl font-extrabold">
                MC
              </div>
              <div className="min-w-0">
                <p className="text-xl font-extrabold tracking-[-0.02em]">
                  {site.physioName}
                </p>
                <p className="mt-1 text-sm text-brand-100">
                  {site.qualifications}
                </p>
                <p className="mt-1 text-xs text-brand-200">
                  Home-visit physiotherapy
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
                At a glance
              </p>
              <ul className="mt-3 space-y-3">
                {atAGlance.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-brand-50"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm text-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {site.hours} · By appointment
            </div>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2">
          <SectionHeading
            eyebrow="About your physiotherapist"
            title="Care that comes to you — and a plan you understand."
            description={`MoveCare is a home-visit physiotherapy practice led by ${site.physioName}. Every session is with the same physiotherapist, so your care stays consistent from assessment onwards.`}
          />

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Treatment starts with listening and a proper physical assessment. We
            explain what we find, agree on practical goals, and build a plan
            around your daily routine — not a fixed package.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {approach.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100">
                  <Check
                    className="h-3.5 w-3.5 text-brand-700"
                    aria-hidden="true"
                  />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={enquiryHref}
              size="lg"
              className="w-full sm:w-auto"
            >
              Book an assessment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={servicesHref}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
