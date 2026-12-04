import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { areas } from "@/content/areas";
import { phoneLink, site, whatsappLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AreasSection({
  enquiryHref = "/contact#enquiry",
}: {
  enquiryHref?: string;
} = {}) {
  return (
    <section
      id="areas"
      className="scroll-mt-24 border-y border-slate-100 bg-[#f4f8fd] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Service areas"
          title="Home visits across Delhi and Gurugram."
          description="We cover Delhi and Gurugram. If your area is not listed, call and we will confirm."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
          {areas.map((area) => (
            <article
              key={area.slug}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:border-brand-200 hover:shadow-[0_18px_45px_-30px_rgba(15,42,67,0.35)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <MapPin
                  className="h-5 w-5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>

              <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-ink">
                {area.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {area.description}
              </p>

              <a
                href={enquiryHref}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
              >
                Check availability
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-sm font-bold text-ink">
              Outside these areas?
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Send us your location and we will confirm whether a home visit is
              possible.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <ButtonLink
              href={phoneLink}
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call
            </ButtonLink>
            <ButtonLink
              href={whatsappLink()}
              variant="whatsapp"
              size="md"
              className="w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
          {site.areasLine} · Home visits by appointment
        </p>
      </Container>
    </section>
  );
}
