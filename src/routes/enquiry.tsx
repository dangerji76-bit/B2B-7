import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/site/layout";
import { modesForRegion, pageHead, regionScope } from "@/lib/site";
import { enquirySchema } from "@/lib/enquiry";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/enquiry")({
  head: () =>
    pageHead(
      "Business Enquiry",
      "Tell Easy IT Setup about your commercial network, print fleet or camera infrastructure scope. Consent-based business enquiry for India and the United States.",
    ),
  component: Enquiry,
});
function Enquiry() {
  const [region, setRegion] = useState<"India" | "United States">("India");
  const [mode, setMode] = useState("Remote");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);
    if (form.get("website")) {
      setError("Unable to submit this request.");
      return;
    }
    const result = enquirySchema.safeParse({
      company_name: form.get("company_name"),
      work_email: form.get("work_email"),
      region,
      service_mode: mode,
      affected_system: form.get("affected_system"),
      scope_notes: form.get("scope_notes"),
      authorised: form.get("authorised") === "on",
      privacy_consent: form.get("privacy_consent") === "on",
    });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check the required fields.");
      return;
    }
    setPending(true);
    try {
      const { error: saveError } = await supabase.from("business_enquiries").insert(result.data);
      if (saveError) throw saveError;
      setSubmitted(true);
    } catch {
      setError(
        "Your enquiry could not be saved. Please try again. No booking or charge has been made.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <main>
      <PageHeading
        eyebrow="BUSINESS ENQUIRY / START WITH YOUR SCOPE"
        title="Tell us what your workplace needs."
        description="A commercial system. A clear business requirement. The right delivery mode. Share the essentials and we’ll have a structured starting point—not access to your systems."
      />
      <section className="section">
        <div className="container-site enquiry-layout">
          {submitted ? (
            <div className="success-panel" role="status">
              <CheckCircle2 size={38} className="text-teal" />
              <h2 className="mt-5">Your business enquiry is saved.</h2>
              <p>
                Your request and consent have been securely recorded. This is not a booking or
                remote access authorisation. No charge has been made.
              </p>
              <p>
                The temporary email shown on this draft is not monitored, and automatic email
                delivery is not configured.
              </p>
              <Button
                onClick={() => {
                  setSubmitted(false);
                  setMode("Remote");
                }}
              >
                Submit another enquiry <ArrowUpRight />
              </Button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="company_name">Company name *</label>
                  <input
                    id="company_name"
                    name="company_name"
                    required
                    minLength={2}
                    maxLength={160}
                    placeholder="Your registered business name"
                    autoComplete="organization"
                  />
                </div>
                <div className="field">
                  <label htmlFor="work_email">Work email *</label>
                  <input
                    id="work_email"
                    name="work_email"
                    type="email"
                    required
                    maxLength={254}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>
                <div className="field">
                  <label htmlFor="region">Business region *</label>
                  <select
                    id="region"
                    value={region}
                    onChange={(e) => {
                      setRegion(e.target.value === "India" ? "India" : "United States");
                      setMode("Remote");
                    }}
                  >
                    <option>India</option>
                    <option>United States</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="service_mode">Service mode *</label>
                  <select id="service_mode" value={mode} onChange={(e) => setMode(e.target.value)}>
                    {modesForRegion(region).map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="field field-full">
                  <p className="text-xs leading-6 text-muted-foreground">
                    {regionScope[region]}{" "}
                    {mode === "US Remote + Field Partner" &&
                      "This option requests a feasibility discussion; it does not confirm local technician availability."}
                  </p>
                </div>
                <div className="field field-full">
                  <label htmlFor="affected_system">Affected system *</label>
                  <select name="affected_system" id="affected_system" required defaultValue="">
                    <option value="" disabled>
                      Select the business system
                    </option>
                    <option>Office Networks</option>
                    <option>Business Printers</option>
                    <option>Commercial Cameras</option>
                    <option>Multiple Systems</option>
                  </select>
                </div>
                <div className="field field-full">
                  <label htmlFor="scope_notes">Business scope notes *</label>
                  <textarea
                    name="scope_notes"
                    id="scope_notes"
                    required
                    minLength={20}
                    maxLength={4000}
                    placeholder="Locations, affected users, current systems and the business outcome you need. Please do not include passwords or sensitive data."
                  />
                  <p className="font-mono text-[9px] text-muted-foreground">
                    20–4,000 CHARACTERS · NO CREDENTIALS OR SENSITIVE CONTENT
                  </p>
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="field-full space-y-4">
                  <label className="consent">
                    <input type="checkbox" name="authorised" required />I am authorised to submit
                    this enquiry on behalf of the business and understand this does not authorise
                    remote access or book a service. *
                  </label>
                  <label className="consent">
                    <input type="checkbox" name="privacy_consent" required />
                    <span>
                      I agree to the processing of these details for this enquiry as described in
                      the{" "}
                      <Link
                        to="/policies/$slug"
                        params={{ slug: "privacy-policy" }}
                        className="text-primary underline"
                      >
                        Privacy Policy
                      </Link>
                      . This is not marketing consent. *
                    </span>
                  </label>
                </div>
                {error && (
                  <p role="alert" className="field-full form-error">
                    {error}
                  </p>
                )}
                <div className="field-full">
                  <Button type="submit" size="lg" disabled={pending}>
                    {pending ? (
                      <>
                        <Loader2 className="animate-spin" /> Saving enquiry…
                      </>
                    ) : (
                      <>
                        Submit Business Enquiry <ArrowUpRight />
                      </>
                    )}
                  </Button>
                  <p className="text-[10px] text-muted-foreground mt-4">
                    No payment. No unsolicited access. A written scope comes first.
                  </p>
                </div>
              </div>
            </form>
          )}
          <aside className="side-note">
            <ShieldCheck size={27} className="text-teal" />
            <h3 className="mt-4">A business-first conversation.</h3>
            <ul className="feature-list">
              <li>
                <Check />
                Commercial infrastructure only
              </li>
              <li>
                <Check />
                Clear India and US delivery boundaries
              </li>
              <li>
                <Check />
                Independent of every OEM brand
              </li>
              <li>
                <Check />
                No credentials required to enquire
              </li>
            </ul>
            <p>
              We store your request in Lovable Cloud. Only authorised project management can review
              enquiry records; visitors cannot read them.
            </p>
            <div className="triage mt-6">
              <h3 className="text-sm">Need to make a privacy request?</h3>
              <p>Select Multiple Systems and begin your notes with “Privacy request”.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
