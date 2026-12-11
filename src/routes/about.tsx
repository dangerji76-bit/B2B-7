import { createFileRoute } from "@tanstack/react-router";
import { Check, ShieldCheck, MapPin, FileCheck2 } from "lucide-react";
import { pageHead } from "@/lib/site";
import { PageHeading, CTA } from "@/components/site/layout";
import office from "@/assets/workplace.jpg.asset.json";
import engineering from "@/assets/engineering.jpg.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "The Business",
      "Easy IT Setup is an independent India-headquartered B2B workplace infrastructure consultancy serving India and US businesses with transparent regional delivery.",
    ),
  component: About,
});
function About() {
  return (
    <main>
      <PageHeading
        eyebrow="THE BUSINESS / INDEPENDENT BY DESIGN"
        title="Engineering for the way businesses work."
        description="Easy IT Setup is an independent B2B workplace infrastructure consultancy headquartered in India. We help commercial teams make thoughtful decisions about the systems their workplaces depend on."
      />
      <section className="section">
        <div className="container-site about-grid">
          <div>
            <div className="eyebrow">OUR FOCUS</div>
            <h2>
              Connected systems.
              <br />
              Clear ownership.
            </h2>
            <p className="section-lead">
              Office network architecture, business print fleet configuration and commercial
              camera/PoE deployment are our focus. We work from a written business scope—not a
              consumer support script.
            </p>
            <ul className="feature-list">
              <li>
                <Check />
                Independent of hardware manufacturers and OEM service centres
              </li>
              <li>
                <Check />
                India on-site engineering and remote configuration
              </li>
              <li>
                <Check />
                US remote review and guided configuration, delivered from India
              </li>
            </ul>
          </div>
          <img src={office.url} className="about-photo" alt="A modern commercial workplace" />
        </div>
      </section>
      <section className="section section-white">
        <div className="container-site">
          <div className="eyebrow">OPERATING PRINCIPLES</div>
          <h2>Transparency is part of the infrastructure.</h2>
          <div className="system-grid mt-8">
            {[
              {
                Icon: ShieldCheck,
                title: "Minimum necessary data",
                text: "Start with business impact and system scope. Do not send credentials or sensitive content through an enquiry. Any access is separately authorised and limited.",
              },
              {
                Icon: MapPin,
                title: "Honest regional delivery",
                text: "We are India-based, not a US physical service centre. Future vetted local US field coordination is a scalable capability, subject to availability and a separate agreement.",
              },
              {
                Icon: FileCheck2,
                title: "Documented responsibility",
                text: "Define changes, scope, price, acceptance and handover before delivery. Legal identity and billing particulars must be verified and supplied before contracting.",
              },
            ].map((p) => (
              <div className="review-card" key={p.title}>
                <p.Icon className="text-primary" />
                <h3 className="text-base font-semibold mt-5">{p.title}</h3>
                <p className="section-lead">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-site about-grid">
          <img
            src={engineering.url}
            className="about-photo"
            alt="Engineer reviewing technical infrastructure"
            loading="lazy"
          />
          <div>
            <div className="eyebrow">ONE ENGINEERING TEAM / TWO REGIONS</div>
            <h2>Built around your business context.</h2>
            <p className="section-lead">
              India businesses can combine physical visits with remote review. US teams receive
              remote architecture and guided configuration from our India engineers. Physical tasks
              stay with a competent local team unless a separate third-party arrangement is
              explicitly confirmed.
            </p>
            <p className="section-lead">
              Images are illustrative commercial photography, not photographs of claimed offices,
              staff or clients. We do not display OEM logos or unsupported certifications.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}
