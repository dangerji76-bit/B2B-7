import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { guides } from "@/lib/guides";
import { pageHead } from "@/lib/site";
import { PageHeading } from "@/components/site/layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/guides_/$slug")({
  loader: ({ params }) => {
    const guide = guides.find((g) => g.slug === params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Guide unavailable",
      loaderData?.summary ?? "This Easy IT Setup field guide is unavailable.",
    ),
  component: GuideDetail,
});
function GuideDetail() {
  const g = Route.useLoaderData();
  return (
    <main>
      <PageHeading
        eyebrow={`${g.category.toUpperCase()} / ${g.minutes} MIN READ`}
        title={g.title}
        description={g.summary}
      />
      <section className="section">
        <div className="container-site article-layout">
          <article className="prose-content">
            <Button variant="link" asChild className="p-0">
              <Link to="/guides">
                <ArrowLeft /> All field guides
              </Link>
            </Button>
            <h2>Start with scope, not assumptions.</h2>
            <p>
              This checklist is for an authorised commercial environment. Confirm your business
              owner and affected systems before making any shared changes. The guidance supports
              planning and does not replace site-specific engineering, manufacturer documentation or
              local safety requirements.
            </p>
            {g.steps.map((step, i) => (
              <section key={step}>
                <h2>
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {
                    [
                      "Map the business requirement",
                      "Review the current environment",
                      "Agree a controlled change",
                      "Validate and document",
                    ][i]
                  }
                </h2>
                <p>{step}</p>
              </section>
            ))}
            <h2>Handover record</h2>
            <ul>
              <li>Affected locations, devices and the authorised business owner.</li>
              <li>Approved changes, configuration references and test results.</li>
              <li>Rollback notes, outstanding risks and ongoing operational ownership.</li>
            </ul>
            <div className="triage">
              <h3>Physical work is a separate scope.</h3>
              <p>
                India on-site visits can include agreed physical engineering. US delivery is remote
                from India; cabling, mounting and hands-on work require your local team or a
                separately confirmed future third-party field arrangement.
              </p>
            </div>
          </article>
          <aside className="side-note">
            <ShieldCheck className="text-teal" />
            <h3 className="mt-4">An authorised approach</h3>
            <p>
              Never send passwords, footage or sensitive configuration exports in an enquiry. Start
              with the business impact and system scope.
            </p>
            <Button asChild>
              <Link to="/enquiry">
                Discuss this system <ArrowUpRight />
              </Link>
            </Button>
          </aside>
        </div>
      </section>
    </main>
  );
}
