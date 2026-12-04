/**
 * Central business details.
 *
 * IMPORTANT: Everything marked [placeholder] must be replaced with the real
 * business details before the site goes live. Keeping them in one file means
 * you only update them once.
 */
export const site = {
  name: "MoveCare Physiotherapy",
  shortName: "MoveCare",
  tagline: "Physiotherapy that comes to you",
  description:
    "One-to-one home physiotherapy in Delhi and Gurugram for back, neck and knee pain, sports injuries, post-surgery rehab and senior mobility.",

  // [placeholder] Replace with the physiotherapist's real details.
  physioName: "[Vineet]",
  qualifications: "BPT, MPT (Orthopaedics)",
  registrationNumber: "[Add registration number]",

  // [placeholder] Replace with the real phone and WhatsApp Business number.
  phoneDisplay: "+91 8826921857",
  phoneE164: "+918826921857",
  whatsappNumber: "8826921857",
  email: "vineentpanchal06@gmail.com",

  hoursShort: "Mon–Sun, 8am–8pm",
  hours: "Monday to Sunday, 8:00 AM – 8:00 PM",
  areasLine: "Delhi & Gurugram",
  city: "Delhi",

  // [placeholder] Replace with the final domain after purchase.
  url: "https://www.example.com",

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
