import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { RESOURCES } from "@/data/site";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Templates, Guides & Checklists | SHELIYA" },
      { name: "description", content: "Free templates, checklists and guides on project estimation, QA, digital transformation, app costing, due diligence, design systems, SEO and cloud costs." },
      { property: "og:title", content: "Resources — Templates, Guides & Checklists | SHELIYA" },
      { property: "og:description", content: "Free templates, checklists and guides on project estimation, QA, digital transformation, app costing, due diligence, design systems, SEO and cloud costs." },
    ],
  }),
  component: Resources,
});

function Resources() {
  return (
    <>
      <PageHero breadcrumb="Resources" eyebrow="Resources" title="The templates and checklists we use internally" subtitle="These are the working documents behind our own delivery process. Take them, adapt them, use them with any vendor — including one that is not us." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <Reveal key={r.title} delay={i * 50}>
              <article className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-7">
                <span className="w-fit rounded-md bg-brand-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">{r.type}</span>
                <h2 className="mt-4 text-base font-bold">{r.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                <Link to="/contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">{r.cta} <ArrowRight className="size-3.5" /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
