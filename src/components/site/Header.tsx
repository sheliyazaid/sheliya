import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { SERVICES, COMPANY } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services", mega: true },
  { to: "/portfolio", label: "Work" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/industries", label: "Industries" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Insights" },
] as const;

const MORE = [
  { to: "/process", label: "How We Work" },
  { to: "/team", label: "Our Team" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/clients", label: "Clients" },
  { to: "/resources", label: "Resources" },
  { to: "/careers", label: "Careers" },
  { to: "/faq", label: "FAQ" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <div className="hidden border-b border-border/70 bg-ink text-ink-foreground lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="text-ink-muted">
            {COMPANY.tagline} · Ahmedabad · Dubai · San Francisco
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink-foreground">
              <Phone className="size-3" /> {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="text-ink-muted transition-colors hover:text-ink-foreground">
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-md bg-brand-gradient text-sm font-bold text-primary-foreground shadow-lift transition-transform duration-300 group-hover:rotate-6">
            S
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            SHELIYA
            <span className="ml-1 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:inline">
              Agency
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <div key={item.to} className="group relative">
              <Link
                to={item.to}
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {item.label}
                {"mega" in item && item.mega ? <ChevronDown className="size-3.5" /> : null}
              </Link>
              {"mega" in item && item.mega ? (
                <div className="invisible absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-popover p-3 shadow-card">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
                      >
                        <span className="block text-sm font-semibold">{s.title}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{s.short.slice(0, 52)}…</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}

          <div className="group relative">
            <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
              More <ChevronDown className="size-3.5" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 w-56 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="rounded-xl border border-border bg-popover p-2 shadow-card">
                {MORE.map((m) => (
                  <Link key={m.to} to={m.to} className="block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-primary">
                    {m.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-md border border-border px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary lg:inline-flex"
          >
            Contact
          </Link>
          <Link
            to="/quote"
            className="hidden rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift md:inline-flex"
          >
            Get a Quote
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-md border border-border xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-x-0 bottom-0 top-[73px] z-40 overflow-y-auto border-t border-border bg-background px-6 py-6 xl:hidden">
          <div className="flex flex-col gap-1">
            {[...NAV, ...MORE].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-accent"
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Services</p>
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
              >
                {s.title}
              </Link>
            ))}
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-md bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
