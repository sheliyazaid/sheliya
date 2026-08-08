import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-gradient text-ink-foreground">
      <div className="absolute inset-0 grid-lines opacity-70" aria-hidden />
      <div
        className="absolute -right-24 -top-24 size-80 rounded-full bg-primary/25 blur-3xl animate-float"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:py-24">
        {breadcrumb ? (
          <p className="mb-5 text-xs text-ink-muted">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink-foreground">{breadcrumb}</span>
          </p>
        ) : null}
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary animate-rise">
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl animate-rise">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg animate-rise">{subtitle}</p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

export function Section({
  children,
  className,
  muted = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  muted?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", muted ? "bg-secondary" : "bg-background", className)}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  text,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow ? (
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</span>
      ) : null}
      <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl lg:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p> : null}
    </Reveal>
  );
}

export function CTA({
  title = "Let's scope your next project",
  text = "A 30-minute call is usually enough for us to tell you whether we are the right fit, what it will cost, and how long it will take.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink-gradient py-16 text-ink-foreground sm:py-20">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <h2 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
            >
              Get a Free Quote <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Talk to an Expert
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-xs text-ink-muted">
            {["NDA signed before discussion", "No obligation estimate", "Reply within 2 working days"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-primary" /> {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StatStrip({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 70} className="bg-card p-6 text-center">
          <p className="text-3xl font-extrabold text-primary sm:text-4xl">{s.value}</p>
          <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-4">
        {doubled.map((c, i) => (
          <span
            key={`${c}-${i}`}
            className="whitespace-nowrap rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-muted-foreground"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
