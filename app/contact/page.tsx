import type { Metadata } from "next";

import { ContactBookingSection } from "@/components/sections/ContactBookingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { site, siteUrl } from "@/content/site";

const title = "Contact & Book Appointment";
const description =
  "Book a home physiotherapy appointment in Delhi or Gurugram. Call, WhatsApp or send the enquiry form and we will call you back to confirm a suitable time.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/contact",
    siteName: site.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const baseUrl = siteUrl().replace(/\/$/, "");

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: title,
      item: `${baseUrl}/contact`,
    },
  ],
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `${title} | ${site.name}`,
  description,
  url: `${baseUrl}/contact`,
  mainEntity: {
    "@type": "MedicalBusiness",
    name: site.name,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: ["Delhi", "Gurugram"],
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactSchema} />

      <PageHero
        breadcrumb="Contact"
        eyebrow="Contact & book appointment"
        title={
          <>
            Book a <span className="text-brand-600">home visit</span>.
          </>
        }
        description="Tell us what is going on and where you are in Delhi or Gurugram. We will call you back, confirm whether a home visit is suitable, and arrange a time that works for you."
        enquiryHref="#enquiry"
      />

      <ContactBookingSection />

      <FaqSection />
    </>
  );
}
