import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.name} website and services.`,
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
            <h2 className="text-xl font-bold text-ink">Use of this website</h2>
            <p className="mt-3">
              This website provides general information about home
              physiotherapy services and allows visitors to submit an enquiry.
              It does not provide emergency medical care or establish a
              physiotherapist-patient relationship until an appointment is
              confirmed directly with us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Appointments and enquiries</h2>
            <p className="mt-3">
              Submitting a form or sending a WhatsApp message is a request for
              contact, not a confirmed appointment. Availability, suitability,
              location and fees must be confirmed before any home visit is
              scheduled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Medical information</h2>
            <p className="mt-3">
              Website content is general information and is not a substitute for
              medical advice, examination, diagnosis or treatment. Seek prompt
              medical attention for emergency symptoms or when urgent professional
              care is required.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Service suitability and results</h2>
            <p className="mt-3">
              Physiotherapy suitability and outcomes vary by individual
              condition. We may recommend that you consult or be evaluated by
              another qualified healthcare professional where appropriate.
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
