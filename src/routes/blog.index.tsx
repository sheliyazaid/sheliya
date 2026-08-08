import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { POSTS } from "@/data/site";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Insights & Blog — Engineering, Product and Growth | SHELIYA" },
      { name: "description", content: "Practical articles from the SHELIYA team on tech stacks, MVP scope, performance, applied AI, offshore delivery and design systems." },
      { property: "og:title", content: "Insights & Blog — Engineering, Product and Growth | SHELIYA" },
      { property: "og:description", content: "Practical articles from the SHELIYA team on tech stacks, MVP scope, performance, applied AI, offshore delivery and design systems." },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero breadcrumb="Insights" eyebrow="Blog & Insights" title="Notes from projects, written by the people who did the work" subtitle="No listicles or reheated press releases. These are the arguments we actually have internally, written down." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 50}>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                <h2 className="mt-2 text-lg font-bold leading-snug">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">{p.author} · {p.date} · {p.read}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
