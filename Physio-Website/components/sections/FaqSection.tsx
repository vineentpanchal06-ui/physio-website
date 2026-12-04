import { ChevronDown, MessageCircle, Phone } from "lucide-react";

import { faqs } from "@/content/faqs";
import { phoneLink, whatsappLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Questions"
            title="Before you book a home visit."
            description="Straight answers to the questions patients ask most often. If yours is not here, call or WhatsApp us."
          />

          <div className="mt-6 rounded-2xl border border-slate-200 bg-[#f4f8fd] p-5">
            <p className="text-sm font-bold text-ink">Still have a question?</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Speak to us directly before booking. We are happy to explain how
              home physiotherapy works.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <ButtonLink
                href={phoneLink}
                variant="outline"
                size="md"
                className="w-full sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call now
              </ButtonLink>
              <ButtonLink
                href={whatsappLink()}
                variant="whatsapp"
                size="md"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              name="homepage-faq"
              className="group rounded-2xl border border-slate-200 bg-white transition-colors open:border-brand-200 open:bg-brand-50/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base font-bold text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
