import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { PACKAGES, RETAINERS } from "@/data/site";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Packages — Transparent Project Costs | SHELIYA" },
      { name: "description", content: "Clear starting prices for website, product and enterprise engagements, plus monthly support, growth and dedicated team retainers." },
      { property: "og:title", content: "Pricing & Packages — Transparent Project Costs | SHELIYA" },
      { property: "og:description", content: "Clear starting prices for website, product and enterprise engagements, plus monthly support, growth and dedicated team retainers." },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero breadcrumb="Pricing" eyebrow="Pricing & Packages" title="Honest starting numbers, not a call to find out the price" subtitle="Every project is scoped individually, but these are the bands most engagements fall into. Final estimates come with written assumptions after discovery." />
      <Section>
        <SectionHead center eyebrow="Project packages" title="Three delivery tiers" text="Prices are indicative starting points in INR. International clients are quoted in USD, AED or EUR at the equivalent rate." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 70}>
              <div className={p.highlight ? "relative h-full rounded-xl border-2 border-primary bg-card p-8 shadow-lift" : "card-hover h-full rounded-xl border border-border bg-card p-8"}>
                {p.highlight ? <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">Most chosen</span> : null}
                <h2 className="text-lg font-bold">{p.name}</h2>
                <p className="mt-4 text-3xl font-extrabold text-primary">{p.price}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{p.priceNote}</p>
                <p className="mt-4 text-sm text-muted-foreground">Best for: {p.best}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (<li key={f} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>))}
                </ul>
                <p className="mt-6 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Typical timeline: {p.timeline}</p>
                <Link to="/quote" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">Request this package <ArrowRight className="size-4" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="Ongoing" title="Monthly retainers after launch" text="Most clients keep a retainer so fixes, updates and small features do not need a new contract each time." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {RETAINERS.map((r, i) => (
            <Reveal key={r.name} delay={i * 60}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-7">
                <h3 className="text-base font-bold">{r.name}</h3>
                <p className="mt-2 text-2xl font-extrabold text-primary">{r.price}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-border bg-card p-7">
          <h3 className="text-base font-bold">What affects the final price</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">Integration count, compliance requirements, content volume, design complexity, expected traffic and how much of the requirement is already documented. We list every assumption in the estimate so you can see exactly what would move the number.</p>
        </div>
      </Section>
      <CTA />
    </>
  );
}
