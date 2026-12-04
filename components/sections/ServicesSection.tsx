import { ArrowRight, Check } from "lucide-react";

import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Container } from "@/components/ui/Container";

export function ServicesSection({
  enquiryHref = "/contact#enquiry",
  detailed = false,
}: {
  enquiryHref?: string;
  detailed?: boolean;
} = {}) {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we treat"
            title="Physiotherapy for the problems that limit your day."
            description="Focused, hands-on treatment for the issues we see most often. Every plan starts with an assessment and is adjusted to your goals."
          />
          <p className="max-w-xs text-sm leading-6 text-slate-500 lg:text-right">
            Not sure which service fits? Call or WhatsApp and we will guide you
            to the right starting point.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="group flex h-full scroll-mt-24 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_18px_45px_-28px_rgba(15,42,67,0.35)] sm:p-6"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <ServiceIcon name={service.icon} />
              </span>

              <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-ink">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {service.summary}
              </p>

              {detailed ? (
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {service.description}
                </p>
              ) : null}

              <ul className="mt-4 space-y-2">
                {service.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-5 text-slate-500"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={enquiryHref}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
              >
                Enquire about this service
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-xl bg-slate-50 p-4 text-xs leading-6 text-slate-500">
          Treatment is based on an individual assessment. Outcomes vary from
          person to person, and physiotherapy is not suitable for every
          condition. If you need medical review, we will tell you.
        </p>
      </Container>
    </section>
  );
}
