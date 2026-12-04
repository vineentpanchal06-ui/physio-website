/**
 * Central business details.
 *
 * Business details are centralized here so they can be updated in one place.
 */
export const site = {
  name: "MoveCare Physiotherapy",
  shortName: "MoveCare",
  tagline: "Physiotherapy that comes to you",
  description:
    "One-to-one home physiotherapy in Delhi and Gurugram for back, neck and knee pain, sports injuries, post-surgery rehab and senior mobility.",

  // Physiotherapist details.
  physioName: "Vineet",
  qualifications: "BPT, MPT (Orthopaedics)",
  registrationNumber: "[Add registration number]",

  // Phone and WhatsApp Business number.
  phoneDisplay: "+91 88269 21857",
  phoneE164: "+918826921857",
  whatsappNumber: "918826921857",
  email: "vineentpanchal06@gmail.com",

  hoursShort: "Mon–Sat, 8am–8pm",
  hours: "Monday to Saturday, 8:00 AM – 8:00 PM",
  areasLine: "Delhi & Gurugram",
  city: "Delhi",

  // Current Vercel deployment URL; replace after connecting a custom domain.
  url: "https://physio-website-green.vercel.app",

  whatsappMessage:
    "Hi, I would like to book a home physiotherapy visit. Could you share the next available time?",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About & Services", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const phoneLink = `tel:${site.phoneE164}`;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? site.url;
}
