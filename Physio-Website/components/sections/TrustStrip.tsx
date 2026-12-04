import {
  ClipboardList,
  MapPin,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

const items = [
  {
    icon: MapPin,
    title: "Home visits",
    description: "Delhi and Gurugram",
  },
  {
    icon: UserRound,
    title: "One-to-one care",
    description: "The same physiotherapist throughout",
  },
  {
    icon: ShieldCheck,
    title: "Qualified physiotherapist",
    description: site.qualifications,
  },
  {
    icon: ClipboardList,
    title: "A clear treatment plan",
    description: "Assessment, treatment and home exercises",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="What you can expect"
      className="border-b border-slate-100 bg-white"
    >
      <Container className="grid gap-4 py-6 sm:grid-cols-2 sm:gap-5 sm:py-7 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Icon
                  className="h-5 w-5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink">{item.title}</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
