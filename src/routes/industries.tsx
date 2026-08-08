import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { INDUSTRIES } from "@/data/site";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve — Healthcare, FinTech, Retail & More | SHELIYA" },
      { name: "description", content: "SHELIYA builds software for healthcare, fintech, retail, education, logistics, real estate, travel and manufacturing teams." },
      { property: "og:title", content: "Industries We Serve — Healthcare, FinTech, Retail & More | SHELIYA" },
      { property: "og:description", content: "SHELIYA builds software for healthcare, fintech, retail, education, logistics, real estate, travel and manufacturing teams." },
    ],
  }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <PageHero breadcrumb="Industries" eyebrow="Industries We Serve" title="Domain context that shortens every conversation" subtitle="We have shipped production systems in regulated, operational and high-volume environments. That experience shows up as fewer discovery cycles and fewer expensive surprises." />
      <Section>
        <SectionHead eyebrow="Sectors" title="Eight industries where we have repeat experience" text="Each of these has its own compliance, integration and operational realities. We staff engagements with people who have worked in the sector before." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 50}>
              <article className="card-hover h-full rounded-xl border border-border bg-card p-7">
                <h2 className="text-lg font-bold">{ind.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.text}</p>
                <ul className="mt-4 space-y-2">
                  {ind.points.map((p) => (<li key={p} className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="size-4 text-primary" />{p}</li>))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10"><Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">See industry case studies <ArrowRight className="size-4" /></Link></div>
      </Section>
      <CTA />
    </>
  );
}
