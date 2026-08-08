import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { projectImage } from "@/components/site/images";
import { PROJECTS } from "@/data/site";

export const Route = createFileRoute("/case-studies/")({
  head: () => ({
    meta: [
      { title: "Case Studies — Measured Project Outcomes | SHELIYA" },
      { name: "description", content: "In-depth case studies covering the challenge, the approach and the measured business result of SHELIYA engagements." },
      { property: "og:title", content: "Case Studies | SHELIYA" },
      { property: "og:description", content: "Challenge, approach and measured outcome for six client engagements." },
    ],
  }),
  component: CaseStudies,
});

function CaseStudies() {
  return (
    <>
      <PageHero breadcrumb="Case Studies" eyebrow="Case Studies" title="The full story behind the numbers" subtitle="What the client was struggling with, what we actually did, and what changed afterwards — including the parts that were harder than expected." />
      <Section>
        <SectionHead eyebrow="Deep dives" title="Six engagements documented end to end" />
        <div className="mt-12 space-y-6">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 50}>
              <Link to="/case-studies/$slug" params={{ slug: p.slug }} className="card-hover grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-[300px_1fr]">
                <img src={projectImage(p.image)} alt={`${p.title} case study`} width={1200} height={800} loading="lazy" className="h-56 w-full object-cover md:h-full" />
                <div className="p-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.industry} · {p.duration}</span>
                  <h2 className="mt-2 text-xl font-bold">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-8 border-t border-border pt-4">
                    {p.metrics.map((m) => (
                      <div key={m.label}><p className="text-xl font-extrabold text-primary">{m.value}</p><p className="text-[11px] uppercase tracking-wide text-muted-foreground">{m.label}</p></div>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Read full case study <ArrowRight className="size-3.5" /></span>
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
