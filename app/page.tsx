import { AboutSection } from "@/components/sections/AboutSection";
import { AreasSection } from "@/components/sections/AreasSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { areas } from "@/content/areas";
import { faqs } from "@/content/faqs";
import { site, siteUrl } from "@/content/site";

const baseUrl = siteUrl().replace(/\/$/, "");

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${baseUrl}/#physiotherapy`,
  name: site.name,
  description: site.description,
  url: baseUrl,
  telephone: site.phoneE164,
  email: site.email,
  medicalSpecialty: "Physiotherapy",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  areaServed: areas.map((area) => ({
    "@type": "Place",
    name: area.name,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  founder: {
    "@type": "Person",
    name: site.physioName,
    jobTitle: "Physiotherapist",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={faqSchema} />

      <Hero />
      <TrustStrip />
      <ServicesSection />
      <AboutSection
        enquiryHref="/contact#enquiry"
        servicesHref="/about#services"
      />
      <ProcessSection />
      <AreasSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
