import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/AboutSection";
import { AreasSection } from "@/components/sections/AreasSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { site, siteUrl } from "@/content/site";

const title = "About & Services";
const description =
  "Meet your home-visit physiotherapist and explore treatment for back, neck and knee pain, sports injuries, post-surgery recovery and senior mobility in Delhi and Gurugram.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/about",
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
      item: `${baseUrl}/about`,
    },
  ],
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `${title} | ${site.name}`,
  description,
  url: `${baseUrl}/about`,
  about: {
    "@type": "MedicalBusiness",
    name: site.name,
    description: site.description,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: ["Delhi", "Gurugram"],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={aboutSchema} />

      <PageHero
        breadcrumb="About & Services"
        eyebrow="About & services"
        title={
          <>
            One-to-one care. <span className="text-brand-600">Six focused services.</span>
          </>
        }
        description="One-to-one home physiotherapy led by the same qualified physiotherapist from assessment onwards. Practical treatment for the problems that limit your day, across Delhi and Gurugram."
        enquiryHref="/contact#enquiry"
      />

      <TrustStrip />

      <AboutSection
        enquiryHref="/contact#enquiry"
        servicesHref="#services"
      />

      <ServicesSection detailed enquiryHref="/contact#enquiry" />

      <ProcessSection />

      <AreasSection enquiryHref="/contact#enquiry" />

      <ContactSection enquiryHref="/contact#enquiry" />
    </>
  );
}
