import { z } from "zod";

import { allAreaValues } from "@/content/areas";
import { localitiesByArea } from "@/content/localities";
import { allServiceValues } from "@/content/services";
import { normaliseIndianMobile } from "@/lib/phone";

const areaValues = allAreaValues as readonly string[];
const serviceValues = allServiceValues as readonly string[];

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Please keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .max(20, "Please enter a valid mobile number.")
    .refine(
      (value) => normaliseIndianMobile(value) !== null,
      "Enter a valid 10-digit Indian mobile number.",
    ),
  service: z
    .string()
    .refine((value) => serviceValues.includes(value), "Please choose a service."),
  area: z
    .string()
    .refine((value) => areaValues.includes(value), "Please choose your city."),
  locality: z
    .string()
    .trim()
    .min(2, "Please enter your area or locality.")
    .max(120, "Please keep your locality under 120 characters."),
  preferredDate: z
    .string()
    .optional()
    .default("")
    .refine(
      (value) => value === "" || isValidDate(value),
      "Please select a valid date.",
    ),
  preferredTime: z
    .string()
    .optional()
    .default("")
    .refine(
      (value) => value === "" || /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
      "Please enter a valid preferred time.",
    ),
  message: z
    .string()
    .trim()
    .max(500, "Please keep your message under 500 characters.")
    .optional()
    .default(""),
  consent: z
    .boolean()
    .refine(
      (value) => value === true,
      "Please confirm that we can contact you about this enquiry.",
    ),
  // Hidden anti-spam field. Real visitors never fill this in, so any value
  // means the submission is automated. Accept it here so the route can return
  // a normal-looking response to bots.
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().optional(),
  pageUrl: z.string().max(500).optional(),
  referrer: z.string().max(500).optional(),
  utm: z
    .object({
      source: z.string().max(100).optional(),
      medium: z.string().max(100).optional(),
      campaign: z.string().max(150).optional(),
      content: z.string().max(150).optional(),
      term: z.string().max(150).optional(),
    })
    .optional()
    .default({}),
})
  .superRefine((data, context) => {
    if (!localitiesByArea[data.area]?.includes(data.locality)) {
      context.addIssue({
        code: "custom",
        path: ["locality"],
        message: "Please choose a locality in your selected city.",
      });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryOutput = z.output<typeof enquirySchema>;
