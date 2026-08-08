import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook, ArrowRight } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/site";

const company = [
  { to: "/about", label: "About Us" },
  { to: "/process", label: "How We Work" },
  { to: "/team", label: "Our Team" },
  { to: "/careers", label: "Careers" },
  { to: "/clients", label: "Clients" },
  { to: "/contact", label: "Contact Us" },
] as const;

const explore = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/industries", label: "Industries" },
  { to: "/pricing", label: "Pricing" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Insights" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
] as const;

const legal = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/refund-policy", label: "Refund & Cancellation" },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Have a project in mind?</h2>
            <p className="mt-2 max-w-xl text-sm text-ink-muted">
              Tell us the problem you are trying to solve. You will get a written response with scope, timeline and an
              honest estimate within two working days.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
            >
              Get a Free Quote <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-md bg-brand-gradient text-sm font-bold text-primary-foreground">
              S
            </span>
            <span className="text-lg font-extrabold tracking-tight">SHELIYA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            SHELIYA is a digital product engineering and growth agency. Since {COMPANY.founded} we have delivered 650+
            web, mobile, cloud and marketing projects for companies in 38 countries.
          </p>
          <div className="mt-6 space-y-3 text-sm text-ink-muted">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {COMPANY.address}
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-primary" />
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-ink-foreground">
                {COMPANY.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-ink-foreground">
                {COMPANY.email}
              </a>
            </p>
          </div>
          <div className="mt-6 flex gap-2">
            {[Linkedin, Twitter, Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social profile"
                className="grid size-9 place-items-center rounded-md border border-white/15 text-ink-muted transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="transition-colors hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
            {company.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
            {explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} SHELIYA Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {legal.map((l) => (
              <Link key={l.to} to={l.to} className="transition-colors hover:text-primary">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
