import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Network, Menu, X, ShieldCheck, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { disclaimer, temporaryEmail } from "@/lib/site";
const navigation = [
  { to: "/" as const, label: "Overview" },
  { to: "/guides" as const, label: "Field Guides" },
  { to: "/process" as const, label: "Our Process" },
  { to: "/about" as const, label: "The Business" },
  { to: "/policies" as const, label: "Policies" },
];
export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-symbol">
        <Network size={23} />
      </span>
      <span>
        <span className="brand-name">
          easy<span className="text-primary">it</span>setup<span className="text-primary">.</span>
        </span>
        <span className="brand-sub block">WORKPLACE INFRASTRUCTURE</span>
      </span>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="utility-bar">
        <div className="container-site utility-inner">
          <span className="flex items-center gap-2">
            <span className="status-dot" /> INDEPENDENT B2B INFRASTRUCTURE CONSULTANCY
          </span>
          <span className="utility-extra">INDIA BASED. GLOBALLY CONNECTED.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container-site header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((n) => (
              <Link className="nav-link" key={n.to} to={n.to} activeOptions={{ exact: true }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Button asChild className="header-cta" size="lg">
            <Link to="/enquiry">
              Business Enquiry <ArrowUpRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((n) => (
              <Link className="nav-link" key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Button asChild>
              <Link to="/enquiry" onClick={() => setOpen(false)}>
                Business Enquiry <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-site">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Thoughtful infrastructure for workplaces that need to keep moving. Independent
              engineering, clear scope, documented delivery.
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck size={14} /> Commercial businesses only · India & United States
            </p>
          </div>
          <div>
            <h3>EXPLORE</h3>
            <Link to="/guides">Field Guides</Link>
            <Link to="/process">Our Process</Link>
            <Link to="/about">The Business</Link>
          </div>
          <div>
            <h3>TRUST & TRANSPARENCY</h3>
            <Link to="/policies">Policy Library</Link>
            <Link to="/policies/$slug" params={{ slug: "privacy-policy" }}>
              Privacy Policy
            </Link>
            <Link
              to="/policies/$slug"
              params={{ slug: "independent-provider-trademark-disclaimer" }}
            >
              Independent Provider
            </Link>
          </div>
          <div>
            <h3>LET’S TALK BUSINESS</h3>
            <Link to="/enquiry">Submit an Enquiry ↗</Link>
            <p>{temporaryEmail}</p>
            <p className="temporary-note">
              Temporary display address; not monitored. Use the enquiry form.
            </p>
          </div>
        </div>
        <div className="disclosure">
          {disclaimer} India: on-site visits and remote configuration. United States: remote
          services delivered from India; future third-party physical field coordination is subject
          to separate confirmation and availability.
        </div>
        <div className="footer-bottom">
          <span>© 2026 Easy IT Setup. All rights reserved.</span>
          <span>INDEPENDENT BY DESIGN. ACCOUNTABLE BY PROCESS.</span>
        </div>
      </div>
    </footer>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading">
      <div className="container-site">
        <div className="eyebrow">
          <span className="status-dot" />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta-band">
      <div className="container-site cta-inner">
        <div>
          <h2>Let’s put your workplace in working order.</h2>
          <p>A clear scope. The right delivery mode. An accountable engineering team.</p>
        </div>
        <Button asChild size="lg">
          <Link to="/enquiry">
            Start a Business Enquiry <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function Animate({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-enter]", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        clearProps: "all",
      });
      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .forEach((el) =>
          gsap.from(el, {
            y: 24,
            duration: 0.65,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            clearProps: "all",
          }),
        );
    }, ref);
    return () => ctx.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
export function TextLink({
  to,
  label,
}: {
  to: "/guides" | "/process" | "/enquiry";
  label: string;
}) {
  return (
    <Button variant="link" asChild className="p-0">
      <Link to={to}>
        {label}
        <ArrowRight />
      </Link>
    </Button>
  );
}
