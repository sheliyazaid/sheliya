import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { JOBS, PERKS } from "@/data/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at SHELIYA — Open Roles in Engineering & Design" },
      { name: "description", content: "Join SHELIYA. Open roles in React, React Native, product design, DevOps, QA automation, SEO and business analysis across Ahmedabad and remote India." },
      { property: "og:title", content: "Careers at SHELIYA — Open Roles in Engineering & Design" },
      { property: "og:description", content: "Join SHELIYA. Open roles in React, React Native, product design, DevOps, QA automation, SEO and business analysis across Ahmedabad and remote India." },
    ],
  }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageHero breadcrumb="Careers" eyebrow="Careers" title="Build things that go into production, not into a slide deck" subtitle="We hire for curiosity and ownership. Engineers here talk to clients, present demos and influence architecture from their first year." />
      <Section>
        <SectionHead eyebrow="Open roles" title="Eight positions currently open" />
        <div className="mt-12 space-y-4">
          {JOBS.map((j, i) => (
            <Reveal key={j.title} delay={i * 40}>
              <article className="card-hover flex flex-col gap-4 rounded-xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-base font-bold">{j.title}</h2>
                  <p className="mt-1.5 text-sm text-muted-foreground">{j.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    {[j.team, j.location, j.type, `${j.exp} experience`].map((t) => (<span key={t} className="rounded-md bg-secondary px-2.5 py-1">{t}</span>))}
                  </div>
                </div>
                <a href="mailto:careers@sheliya.com" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">Apply now <ArrowRight className="size-4" /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="Life at SHELIYA" title="What we offer" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PERKS.map((p, i) => (
            <Reveal key={p.title} delay={i * 50}><div className="card-hover h-full rounded-xl border border-border bg-card p-6"><h3 className="text-sm font-bold">{p.title}</h3><p className="mt-2 text-sm text-muted-foreground">{p.text}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-10 rounded-xl border border-border bg-card p-7">
          <h3 className="text-base font-bold">Hiring process</h3>
          <ol className="mt-4 grid gap-4 sm:grid-cols-4">
            {["Application review (3 days)","Technical conversation (60 min)","Practical exercise (paid, timeboxed)","Team & offer discussion"].map((s, i) => (
              <li key={s} className="rounded-lg bg-secondary p-4 text-sm text-muted-foreground"><span className="font-bold text-primary">0{i+1}.</span> {s}</li>
            ))}
          </ol>
        </div>
      </Section>
      <CTA />
    </>
  );
}
