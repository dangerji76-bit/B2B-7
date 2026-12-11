import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { policies } from "@/lib/policies";
import { pageHead } from "@/lib/site";
import { PageHeading } from "@/components/site/layout";
export const Route = createFileRoute("/policies")({
  head: () =>
    pageHead(
      "Policy Library",
      "15 business, privacy, security and service policy frameworks for Easy IT Setup’s independent India and US commercial infrastructure services.",
    ),
  component: PolicyDirectory,
});
function PolicyDirectory() {
  return (
    <main>
      <PageHeading
        eyebrow="POLICY LIBRARY / TRUST THROUGH TRANSPARENCY"
        title="Clear terms. Informed decisions."
        description="Our approach to business services, privacy, authorised access and independent delivery. These policy frameworks require owner verification and jurisdiction-specific legal review before launch."
      />
      <section className="section">
        <div className="container-site">
          <div className="triage">
            <h3>Read the scope before you engage.</h3>
            <p>
              An enquiry is not a booking or remote access authorisation. Service terms, fees and
              responsibilities are agreed in writing. Policy version: 11 December 2026. Temporary
              contact details must be verified before publication.
            </p>
          </div>
          <div className="policy-list">
            {policies.map((p, i) => (
              <Link
                className="policy-link"
                key={p.slug}
                to="/policies/$slug"
                params={{ slug: p.slug }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
