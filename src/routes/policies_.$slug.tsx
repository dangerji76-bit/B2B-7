import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck, ArrowUpRight } from "lucide-react";
import { policies } from "@/lib/policies";
import { pageHead } from "@/lib/site";
import { PageHeading } from "@/components/site/layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/policies_/$slug")({
  loader: ({ params }) => {
    const p = policies.find((p) => p.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Policy unavailable",
      loaderData?.intro ?? "This Easy IT Setup policy is unavailable.",
    ),
  component: PolicyDetail,
});
function PolicyDetail() {
  const p = Route.useLoaderData();
  return (
    <main>
      <PageHeading
        eyebrow="POLICY LIBRARY / VERSION 11 DECEMBER 2026"
        title={p.title}
        description={p.intro}
      />
      <section className="section">
        <div className="container-site article-layout">
          <article className="prose-content">
            <Button variant="link" asChild className="p-0">
              <Link to="/policies">
                <ArrowLeft /> Policy library
              </Link>
            </Button>
            {p.sections.map((s, i) => (
              <section key={s.heading}>
                <h2>
                  {i + 1}. {s.heading}
                </h2>
                <p>{s.body}</p>
              </section>
            ))}
            <div className="triage">
              <h3>Policy framework status</h3>
              <p>
                These terms describe the proposed operating approach and do not replace an executed
                service agreement or legal advice. The owner must verify legal identity, contacts
                and actual procedures before publishing.
              </p>
            </div>
          </article>
          <aside className="side-note">
            <ShieldCheck className="text-teal" />
            <h3 className="mt-4">Questions or requests?</h3>
            <p>
              Use the business enquiry form to raise a policy concern or privacy request. Never
              include passwords or sensitive client data.
            </p>
            <Button asChild>
              <Link to="/enquiry">
                Submit a request <ArrowUpRight />
              </Link>
            </Button>
            <p>
              Independent B2B provider. India-based engineering. US physical field work only through
              a separately confirmed future arrangement.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
