import { CalendarCheck, ClipboardList, Stethoscope } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: CalendarCheck,
    title: "Tell us what is going on",
    description:
      "Call, WhatsApp or send the enquiry form. Share your main concern and your location so we can check availability.",
  },
  {
    icon: ClipboardList,
    title: "We call you back",
    description:
      "We confirm whether a home visit is suitable, answer your questions, and agree on a time that works for you.",
  },
  {
    icon: Stethoscope,
    title: "Assessment and treatment",
    description:
      "A one-to-one assessment at home, treatment where appropriate, and a clear plan for what to do between visits.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="A simple start, at your pace."
          description="No app to download and no clinic queue. Three straightforward steps from first message to your first home visit."
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className="text-sm font-extrabold tracking-[0.12em] text-slate-300"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-slate-500">
          A doctor’s referral is usually not needed. If you have scans,
          prescriptions or discharge notes, keep them ready for the first visit.
        </p>
      </Container>
    </section>
  );
}
