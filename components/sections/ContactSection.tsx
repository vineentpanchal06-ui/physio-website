import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { phoneLink, site, whatsappLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const nextSteps = [
  {
    title: "We call you back",
    description:
      "We will call to understand your concern and confirm whether a home visit is suitable.",
  },
  {
    title: "We visit your home",
    description:
      "A one-to-one assessment and treatment session at a time that suits you.",
  },
  {
    title: "You get a clear plan",
    description:
      "Practical exercises and advice, with a review schedule if you need one.",
  },
];

export function ContactSection({
  enquiryHref = "/contact#enquiry",
}: {
  enquiryHref?: string;
} = {}) {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl"
      />

      <Container className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Get in touch"
            title="Prefer to speak to someone first?"
            description="Call or WhatsApp and tell us what is going on. We will explain whether a home visit is suitable and what the next step looks like."
            tone="light"
          />

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={phoneLink}
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {site.phoneDisplay}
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

          <dl className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                aria-hidden="true"
              />
              <div>
                <dt className="font-bold text-white">Appointment hours</dt>
                <dd className="mt-1 leading-6 text-slate-300">
                  {site.hours}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                aria-hidden="true"
              />
              <div>
                <dt className="font-bold text-white">Service areas</dt>
                <dd className="mt-1 leading-6 text-slate-300">
                  {site.areasLine}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="font-bold text-white">Email</dt>
                <dd className="mt-1 break-all leading-6 text-slate-300">
                  <a
                    href={`mailto:${site.email}`}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-300"
                aria-hidden="true"
              />
              <div>
                <dt className="font-bold text-white">Phone</dt>
                <dd className="mt-1 leading-6 text-slate-300">
                  <a
                    href={phoneLink}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-7">
          <h3 className="text-lg font-extrabold tracking-[-0.02em]">
            What happens next?
          </h3>

          <ol className="mt-5 space-y-5">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-500/20 text-xs font-extrabold text-brand-100">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <ButtonLink
            href={enquiryHref}
            variant="white"
            size="lg"
            fullWidth
            className="mt-6"
          >
            Request a home visit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>

          <p className="mt-3 text-center text-xs leading-5 text-slate-400">
            No payment is taken through this website.
          </p>
        </div>
      </Container>
    </section>
  );
}
