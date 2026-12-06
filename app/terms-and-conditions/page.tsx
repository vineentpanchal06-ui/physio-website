import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms for using the ${site.name} website and requesting services.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Terms & Conditions"
        eyebrow="Legal"
        title={<>Terms &amp; Conditions</>}
        description={`Terms for using the ${site.name} website and requesting home physiotherapy services.`}
        enquiryHref="/contact#enquiry"
      />

      <Container className="py-10 sm:py-14 lg:py-16">
        <article className="mx-auto max-w-3xl space-y-8 text-base leading-7 text-slate-600">
          <section>
            <h2 className="text-xl font-bold text-ink">Using this website</h2>
            <p className="mt-3">
              This website provides general information about home
              physiotherapy services and allows visitors to submit an enquiry.
              Using the website does not confirm an appointment or create a
              physiotherapist-patient relationship.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              Enquiries and appointments
            </h2>
            <p className="mt-3">
              Submitting the enquiry form or contacting us by phone or WhatsApp
              is a request for contact, not a confirmed booking. Availability,
              service suitability, location and appointment details must be
              confirmed directly with us before a home visit is arranged.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Medical information</h2>
            <p className="mt-3">
              Website content is general information, not medical advice,
              examination, diagnosis or treatment. It is not a substitute for
              consultation with a qualified healthcare professional. For
              urgent or emergency symptoms, seek appropriate medical care
              promptly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              Service suitability and outcomes
            </h2>
            <p className="mt-3">
              Physiotherapy suitability and results vary based on each
              individual&apos;s circumstances. We may recommend assessment or
              advice from another qualified healthcare professional when
              appropriate.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Contact</h2>
            <p className="mt-3">
              Questions about these terms can be sent to{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-brand-700 underline underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </section>
        </article>
      </Container>
    </>
  );
}
