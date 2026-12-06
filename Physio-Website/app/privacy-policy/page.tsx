import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${site.name} and its home physiotherapy enquiry form.`,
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
            <h2 className="text-xl font-bold text-ink">Information we collect</h2>
            <p className="mt-3">
              When you submit an enquiry, we collect your full name, mobile
              number and area or locality. Technical information such as page
              URLs, referrer details and basic device information may also be
              processed to operate and protect the website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">How we use your information</h2>
            <p className="mt-3">
              We use the information you provide to respond to your enquiry,
              discuss home physiotherapy services and arrange an appointment.
              Enquiry data is stored using Supabase, and may also be sent to
              WhatsApp when you choose to continue the conversation there.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Sharing and security</h2>
            <p className="mt-3">
              We do not sell or rent your personal information. Data is used
              only for enquiry handling and related physiotherapy services,
              except where disclosure is required by law or where you explicitly
              contact us through a third-party service such as WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink">Retention and your choices</h2>
            <p className="mt-3">
              We retain enquiry information only for as long as reasonably
              needed for communication, appointment handling and record keeping.
              To request access, correction or deletion of information, contact
              us at{" "}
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
              For privacy questions, please email{" "}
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
