import { z } from "zod";
import { modesForRegion } from "./site";
export const enquirySchema = z
  .object({
    company_name: z.string().trim().min(2).max(160),
    work_email: z.email().max(254),
    region: z.enum(["India", "United States"]),
    service_mode: z.enum(["Remote", "India On-Site Visit", "US Remote + Field Partner"]),
    affected_system: z.enum([
      "Office Networks",
      "Business Printers",
      "Commercial Cameras",
      "Multiple Systems",
    ]),
    scope_notes: z
      .string()
      .trim()
      .min(20, "Please describe the scope in at least 20 characters.")
      .max(4000),
    authorised: z.literal(true),
    privacy_consent: z.literal(true),
  })
  .refine((d) => modesForRegion(d.region).includes(d.service_mode), {
    message: "Choose a service mode available for your region.",
    path: ["service_mode"],
  });
