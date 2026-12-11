import { describe, expect, it } from "vitest";
import { categories, guides } from "@/lib/guides";
import { policies } from "@/lib/policies";
import { modesForRegion, regionScope, disclaimer } from "@/lib/site";
import { enquirySchema } from "@/lib/enquiry";
describe("Commercial content and delivery rules", () => {
  it("provides nine office network guides", () =>
    expect(guides.filter((g) => g.category === categories[0])).toHaveLength(9));
  it("provides twelve business printer guides", () =>
    expect(guides.filter((g) => g.category === "Business Printers")).toHaveLength(12));
  it("provides five commercial camera guides", () =>
    expect(guides.filter((g) => g.category === "Commercial Cameras")).toHaveLength(5));
  it("provides fifteen distinct policy pages", () => {
    expect(policies).toHaveLength(15);
    expect(new Set(policies.map((p) => p.slug)).size).toBe(15);
  });
  it("permits remote and India physical visits in India", () =>
    expect(modesForRegion("India")).toEqual(["Remote", "India On-Site Visit"]));
  it("keeps India visits out of US delivery", () =>
    expect(modesForRegion("United States")).toEqual(["Remote", "US Remote + Field Partner"]));
});
const valid = {
  company_name: "North Office Ltd",
  work_email: "operations@example.com",
  region: "India",
  service_mode: "India On-Site Visit",
  affected_system: "Office Networks",
  scope_notes: "Review our two-floor office network architecture.",
  authorised: true,
  privacy_consent: true,
};
describe("Required enquiry consent and region boundaries", () => {
  it("accepts a fully authorised India onsite enquiry", () =>
    expect(enquirySchema.safeParse(valid).success).toBe(true));
  it("rejects India onsite visits for a United States business", () =>
    expect(enquirySchema.safeParse({ ...valid, region: "United States" }).success).toBe(false));
  it("rejects US field coordination for an India business", () =>
    expect(
      enquirySchema.safeParse({ ...valid, service_mode: "US Remote + Field Partner" }).success,
    ).toBe(false));
  it("requires authorised business consent", () =>
    expect(enquirySchema.safeParse({ ...valid, authorised: false }).success).toBe(false));
  it("requires privacy consent", () =>
    expect(enquirySchema.safeParse({ ...valid, privacy_consent: false }).success).toBe(false));
  it("rejects scope notes under twenty characters", () =>
    expect(enquirySchema.safeParse({ ...valid, scope_notes: "Short note" }).success).toBe(false));
});
