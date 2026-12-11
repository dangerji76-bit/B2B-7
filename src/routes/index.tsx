import { createFileRoute, Link, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Network,
  Printer,
  Camera,
  ShieldCheck,
  Globe2,
  FileCheck2,
  Building2,
  Check,
  Quote,
} from "lucide-react";
import img1 from "../assets/wifi-800.webp"
import img2 from "../assets/setup-800.webp"
import img3 from "../assets/hero-1200.webp"

import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { Animate, CTA, TextLink } from "@/components/site/layout";
import { pageHead, regionScope } from "@/lib/site";
import infrastructure from "@/assets/infrastructure.jpg.asset.json";
import printer from "@/assets/unbranded-office-printer.jpg.asset.json";
import camera from "@/assets/commercial-camera.jpg.asset.json";
const Topology = lazy(() => import("@/components/site/topology"));
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Workplace IT. Built to work.",
      "Independent B2B office networks, business print fleets and commercial camera infrastructure. On-site and remote in India; US remote engineering delivered from India.",
    ),
  component: Home,
});
const systems = [
  {
    title: "Office Networks",
    icon: Network,
    image: img1,
    alt: "Commercial server racks and network infrastructure",
    description:
      "Structured cabling, secure Wi-Fi, switches and office network architecture. Connected, considered and documented.",
    meta: "09 FIELD GUIDES",
  },
  {
    title: "Business Printers",
    icon: Printer,
    image: img2,
    alt: "Business printing equipment",
    description:
      "Shared print queues, network configuration and print fleet workflows. Consistent printing across your workplace.",
    meta: "12 FIELD GUIDES",
  },
  {
    title: "Commercial Cameras",
    icon: Camera,
    image: img3,
    alt: "Commercial security camera infrastructure",
    description:
      "PoE planning, camera networks and recording architecture. A clear view of your commercial environment.",
    meta: "05 FIELD GUIDES",
  },
];
function Home() {
  const [region, setRegion] = useState<"India" | "United States">("India");
  const scopeRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (scopeRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(scopeRef.current, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.3 });
  }, [region]);
  return (
    <Animate>
      <main>
        <section className="hero">
          <img className="hero-photo" src={infrastructure.url} alt="" />
          <div className="container-site hero-inner">
            <div className="eyebrow" data-enter>
              <span className="status-dot" /> COMMERCIAL SYSTEMS. CLEAR ACCOUNTABILITY.
            </div>
            <h1 data-enter>
              Workplace IT.
              <br />
              Built to work.
              <br />
              <span>Across borders.</span>
            </h1>
            <p className="hero-copy" data-enter>
              Office networks. Business printers. Commercial cameras.
              <br />
              Independent infrastructure engineering for businesses
              <br className="hidden md:block" /> in India and the United States.
            </p>
            <div className="hero-actions" data-enter>
              <Button asChild size="lg">
                <Link to="/enquiry">
                  Discuss Your Workplace <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/guides">
                  Explore Field Guides <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="hero-note" data-enter>
              <ShieldCheck size={14} /> B2B ONLY <span>·</span> NO OEM AFFILIATION <span>·</span>{" "}
              SCOPE-FIRST DELIVERY
            </div>
          </div>
          <div className="topology">
            <div className="topology-caption">
              CONNECTED WORKPLACES / TWO REGIONS, ONE ENGINEERING TEAM
            </div>
            <ClientOnly fallback={<div />}>
              <Suspense fallback={<div />}>
                <Topology region={region} />
              </Suspense>
            </ClientOnly>
            <div className="scope-widget">
              <div className="scope-widget-top">
                <span className="eyebrow">YOUR SERVICE REGION</span>
                <div className="segmented" aria-label="Service region">
                  <Button
                    variant="ghost"
                    aria-pressed={region === "India"}
                    onClick={() => setRegion("India")}
                  >
                    🇮🇳 India
                  </Button>
                  <Button
                    variant="ghost"
                    aria-pressed={region === "United States"}
                    onClick={() => setRegion("United States")}
                  >
                    🇺🇸 USA
                  </Button>
                </div>
              </div>
              <p ref={scopeRef}>{regionScope[region]}</p>
            </div>
          </div>
        </section>
        <section className="proof-rail">
          <div className="container-site proof-inner">
            {[
              {
                icon: Building2,
                title: "Commercial, not consumer",
                sub: "PURPOSE-BUILT FOR BUSINESS",
              },
              { icon: Globe2, title: "India + United States", sub: "REGION-APPROPRIATE DELIVERY" },
              {
                icon: ShieldCheck,
                title: "Independent engineering",
                sub: "NO MANUFACTURER AFFILIATION",
              },
              {
                icon: FileCheck2,
                title: "Documented from day one",
                sub: "SCOPE. CHANGE. HANDOVER.",
              },
            ].map((item) => (
              <div className="proof-item" key={item.title}>
                <item.icon />
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.sub}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="container-site">
            <div className="section-title" data-reveal>
              <div>
                <div className="eyebrow">01 / CORE B2B SYSTEMS</div>
                <h2>Three systems. One connected workplace.</h2>
                <p className="section-lead">
                  The infrastructure behind your everyday operations, designed to work together.
                </p>
              </div>
              <TextLink to="/guides" label="View all 26 field guides" />
            </div>
            <div className="system-grid">
              {systems.map((s) => (
                <article className="system-card" key={s.title} data-reveal>
                  <div className="system-image">
                    <img src={s.image} alt={s.alt} loading="lazy" />
                    <div className="system-icon">
                      <s.icon size={20} />
                    </div>
                  </div>
                  <div className="card-content">
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <Link to="/guides" search={{ category: s.title }} className="card-meta">
                      <span>{s.meta}</span>
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section section-white">
          <div className="container-site">
            <div className="section-title">
              <div>
                <div className="eyebrow">02 / DUAL-REGION DELIVERY</div>
                <h2>Local context. Clear boundaries.</h2>
                <p className="section-lead">
                  The same accountable approach. A delivery model that reflects where your business
                  is.
                </p>
              </div>
              <span className="badge-label">
                <Globe2 size={13} /> ENGINEERED FROM INDIA
              </span>
            </div>
            <div className="region-grid">
              <div className="region-panel" data-reveal>
                <h3>🇮🇳 India</h3>
                <p>On the ground. Online. Alongside your team.</p>
                <ul className="feature-list">
                  <li>
                    <Check />
                    On-site physical engineering across business hubs
                  </li>
                  <li>
                    <Check />
                    Remote review, architecture and guided configuration
                  </li>
                  <li>
                    <Check />
                    Cabling, mounting and hands-on work within an agreed scope
                  </li>
                </ul>
              </div>
              <div className="region-panel" data-reveal>
                <h3>🇺🇸 United States</h3>
                <p>Remote expertise. Delivered by our India engineering team.</p>
                <ul className="feature-list">
                  <li>
                    <Check />
                    Remote infrastructure review and network architecture
                  </li>
                  <li>
                    <Check />
                    Authorised, guided configuration with your business owner
                  </li>
                  <li>
                    <Check />
                    Future vetted local field coordination, subject to availability and a separate
                    agreement—not included in remote delivery
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container-site">
            <div className="section-title">
              <div>
                <div className="eyebrow">03 / THE ENGAGEMENT STANDARD</div>
                <h2>Less guesswork. More working systems.</h2>
                <p className="section-lead">
                  Illustrative engagement reviews — fictional examples, not verified client
                  endorsements.
                </p>
              </div>
              <TextLink to="/process" label="See our process" />
            </div>
            <div className="system-grid">
              {[
                {
                  quote:
                    "A documented network plan replaced years of ad hoc changes. Every switch port and business-critical connection had a clear owner.",
                  role: "Operations Lead",
                  city: "Bengaluru, India",
                  mode: "INDIA ON-SITE",
                  system: "Office network architecture",
                },
                {
                  quote:
                    "The remote review gave our office team an agreed print fleet configuration, consistent queues and a handover we could actually use.",
                  role: "IT Coordinator",
                  city: "Austin, Texas",
                  mode: "US REMOTE",
                  system: "Shared business printing",
                },
                {
                  quote:
                    "Separating the camera network and reviewing the PoE budget made the deployment scope clear before any physical installation began.",
                  role: "Facilities Manager",
                  city: "Pune, India",
                  mode: "INDIA REMOTE",
                  system: "Commercial camera planning",
                },
              ].map((r) => (
                <article className="review-card" key={r.city} data-reveal>
                  <Quote size={22} className="text-primary" />
                  <blockquote>“{r.quote}”</blockquote>
                  <strong>
                    {r.role} · {r.city}
                  </strong>
                  <small>{r.system} · Illustrative example</small>
                  <div className="mt-4">
                    <span className="badge-label">{r.mode}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <CTA />
      </main>
    </Animate>
  );
}
