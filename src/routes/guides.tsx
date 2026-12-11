import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ArrowUpRight, Network, Printer, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeading, CTA } from "@/components/site/layout";
import { pageHead } from "@/lib/site";
import { categories, guides } from "@/lib/guides";
export const Route = createFileRoute("/guides")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () =>
    pageHead(
      "Field Guide Directory",
      "26 practical B2B guides for office networks, business printers and commercial camera infrastructure.",
    ),
  component: GuideDirectory,
});
function GuideDirectory() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState("");
  const selected = category && categories.some((c) => c === category) ? category : "All systems";
  const results = guides.filter(
    (g) =>
      (selected === "All systems" || g.category === selected) &&
      `${g.title} ${g.category}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <main>
      <PageHeading
        eyebrow="THE FIELD GUIDE / 26 PRACTICAL GUIDES"
        title="A clearer view of your workplace systems."
        description="Engineering checklists for the people responsible for keeping a business connected. Practical scope, considered changes and a documented handover."
      />
      <section className="section">
        <div className="container-site">
          <div className="triage">
            <h3>One desk or the whole office?</h3>
            <p>
              A single affected desk usually calls for a local configuration check. Multiple desks,
              floors or shared systems point to infrastructure scope. First record who is affected,
              what changed and which business workflows are interrupted—before making shared
              changes.
            </p>
          </div>
          <div className="filter-bar">
            <div className="filter-tabs">
              {["All systems", ...categories].map((c) => (
                <Button
                  key={c}
                  variant={selected === c ? "default" : "outline"}
                  onClick={() => navigate({ search: c === "All systems" ? {} : { category: c } })}
                >
                  {c}{" "}
                  <span className="opacity-60">
                    {c === "All systems" ? 26 : guides.filter((g) => g.category === c).length}
                  </span>
                </Button>
              ))}
            </div>
            <div className="search-wrap">
              <Search />
              <Input
                aria-label="Search guides"
                placeholder="Search field guides…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <p className="font-mono text-xs text-muted-foreground mb-5">
            {results.length} FIELD GUIDES
          </p>
          <div className="guide-grid">
            {results.map((g) => {
              const Icon =
                g.category === "Office Networks"
                  ? Network
                  : g.category === "Business Printers"
                    ? Printer
                    : Camera;
              return (
                <Link
                  key={g.slug}
                  to="/guides/$slug"
                  params={{ slug: g.slug }}
                  className="guide-card"
                >
                  <div className="flex items-center gap-2 text-primary">
                    <Icon size={17} />
                    <span className="font-mono text-[9px]">{g.category.toUpperCase()}</span>
                  </div>
                  <h3>{g.title}</h3>
                  <p>{g.summary}</p>
                  <div className="guide-card-foot">
                    <span>{g.minutes} MIN READ · FIELD CHECKLIST</span>
                    <ArrowUpRight size={17} />
                  </div>
                </Link>
              );
            })}
          </div>
          {results.length === 0 && (
            <div className="triage">
              <h3>No guides match this search.</h3>
              <p>Try another system or a shorter search term.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  navigate({ search: {} });
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </main>
  );
}
