import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTA, PageHero, Section, SectionHead, StatStrip } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { projectImage } from "@/components/site/images";
import { PROJECTS, STATS } from "@/data/site";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Our Work & Digital Projects | SHELIYA" },
      { name: "description", content: "Selected web, mobile, commerce and cloud projects delivered by SHELIYA across healthcare, fintech, retail, logistics, education and hospitality." },
      { property: "og:title", content: "Portfolio | SHELIYA" },
      { property: "og:description", content: "Real projects with documented outcomes across six industries." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero breadcrumb="Portfolio" eyebrow="Our Work" title="Products we designed, built and still help run today" subtitle="A selection of engagements across healthcare, finance, retail, logistics, education and hospitality — each with the measurable outcome it produced." />
      <Section>
        <StatStrip items={STATS} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link to="/case-studies/$slug" params={{ slug: p.slug }} className="card-hover group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={projectImage(p.image)} alt={`${p.title} preview`} width={1200} height={800} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.industry} · {p.category}</span>
                  <h2 className="mt-2 text-lg font-bold">{p.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                    {p.stack.slice(0, 4).map((t) => (<span key={t} className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground">{t}</span>))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Read case study <ArrowRight className="size-3.5" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
