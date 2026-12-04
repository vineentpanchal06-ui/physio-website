import { z } from "zod";

import { allAreaValues } from "@/content/areas";
import { allServiceValues } from "@/content/services";
import { normaliseIndianMobile } from "@/lib/phone";

const areaValues = allAreaValues as readonly string[];
const serviceValues = allServiceValues as readonly string[];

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
    .refine((value) => areaValues.includes(value), "Please choose your area."),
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
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryOutput = z.output<typeof enquirySchema>;
