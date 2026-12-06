import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.name} and its website enquiries.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumb="Privacy Policy"
        eyebrow="Legal"
        title={<>Privacy Policy</>}
        description={`How ${site.name} collects, uses and protects information submitted through this website.`}
        enquiryHref="/contact#enquiry"
      />

      <Container className="py-10 sm:py-14 lg:py-16">
        <article className="mx-auto max-w-3xl space-y-8 text-base leading-7 text-slate-600">
          <section>
            <h2 className="text-xl font-bold text-ink">
              Information we collect
            </h2>
            <p className="mt-3">
              When you submit an enquiry, we collect your full name, mobile
              number and area or locality. Basic technical information, such as
              the page you visited and your referrer, may also be processed to
              operate and protect the website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              How we use your information
            </h2>
            <p className="mt-3">
              We use enquiry details to contact you, discuss home physiotherapy
              services and arrange an appointment. Enquiry records are stored
              securely in our database. If you choose to contact us through
              WhatsApp, that conversation is also subject to WhatsApp&apos;s own
              privacy terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              Sharing and security
            </h2>
            <p className="mt-3">
              We do not sell or rent your personal information. We limit its use
              to responding to enquiries and providing related services, except
              where disclosure is required by law. We take reasonable steps to
              protect enquiry information against unauthorised access.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">
              Retention and your choices
            </h2>
            <p className="mt-3">
              We retain enquiry information only as long as reasonably needed
              for communication, appointment handling and record keeping. To
              request access, correction or deletion, contact us at{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-brand-700 underline underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Contact</h2>
            <p className="mt-3">
              For privacy questions, email{" "}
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
