import { createFileRoute } from "@tanstack/react-router";
import { Check, FileCheck2 } from "lucide-react";
import { PageHeading, Animate, CTA } from "@/components/site/layout";
import { pageHead } from "@/lib/site";
export const Route = createFileRoute("/process")({
  head: () =>
    pageHead(
      "Our Review Process",
      "Scope intake, authorised infrastructure review, change-controlled execution and documented handover for commercial businesses.",
    ),
  component: Process,
});
const steps = [
  {
    title: "Scope intake",
    body: "Start with your business, region, affected systems and operational impact. We distinguish one workstation from a shared infrastructure requirement and agree the right delivery mode.",
    output:
      "A written scope with systems, locations, exclusions, business owner and the proposed delivery mode.",
  },
  {
    title: "Authorised review",
    body: "Remote review or an agreed India on-site visit begins only with your business owner’s explicit authorisation. Access is time-bound, least-privilege and limited to the systems in scope.",
    output:
      "A current-state assessment, risk register and recommended architecture. No silent access or unsolicited changes.",
  },
  {
    title: "Change-controlled execution",
    body: "Agree the change plan, maintenance window, backups, acceptance criteria and rollback path. Additional tasks need written approval before changing the scope or price.",
    output: "Approved configuration changes, validation results and an accountable change record.",
  },
  {
    title: "Handover & documentation",
    body: "Review the outcome with your authorised owner. Document system architecture, approved settings, remaining risks and operational responsibilities. Close temporary access.",
    output:
      "Configuration references, validation checklist, rollback notes and clear ongoing ownership.",
  },
];
function Process() {
  return (
    <Animate>
      <main>
        <PageHeading
          eyebrow="HOW WE WORK / SCOPE BEFORE SYSTEM CHANGES"
          title="Good infrastructure starts with a good process."
          description="Four deliberate steps. No unsolicited access, hidden changes or unclear responsibilities. Every engagement starts with what your business actually needs."
        />
        <section className="section">
          <div className="container-site">
            {steps.map((s, i) => (
              <div className="process-row" key={s.title} data-reveal>
                <span className="step-number">0{i + 1}</span>
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.body}</p>
                </div>
                <div className="process-output">
                  <span className="eyebrow">
                    <FileCheck2 size={14} /> YOUR DELIVERABLE
                  </span>
                  <p className="mt-3">{s.output}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section section-white">
          <div className="container-site">
            <div className="eyebrow">DELIVERY BOUNDARIES</div>
            <h2>Remote expertise isn’t physical installation.</h2>
            <div className="region-grid mt-7">
              <div className="region-panel">
                <h3>Remote engineering</h3>
                <ul className="feature-list">
                  <li>
                    <Check />
                    Architecture, configuration review and guided approved changes
                  </li>
                  <li>
                    <Check />
                    Requires an authorised business representative and suitable access
                  </li>
                  <li>
                    <Check />
                    No physical mounting, cable pulling or electrical tasks
                  </li>
                </ul>
              </div>
              <div className="region-panel">
                <h3>Hands-on field work</h3>
                <ul className="feature-list">
                  <li>
                    <Check />
                    India: separately scoped on-site physical engineering visits
                  </li>
                  <li>
                    <Check />
                    US: your local team handles physical tasks; future vetted field coordination
                    requires explicit confirmation
                  </li>
                  <li>
                    <Check />
                    Qualifications, safety, pricing and workmanship responsibilities agreed before
                    work
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
    </Animate>
  );
}
