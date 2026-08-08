import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { PROCESS } from "@/data/site";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "How We Work — Our 7-Stage Delivery Process | SHELIYA" },
      { name: "description", content: "Discover, define, design, build, test, launch and scale. See exactly what happens at each stage of a SHELIYA engagement." },
      { property: "og:title", content: "How We Work — Our 7-Stage Delivery Process | SHELIYA" },
      { property: "og:description", content: "Discover, define, design, build, test, launch and scale. See exactly what happens at each stage of a SHELIYA engagement." },
    ],
  }),
  component: Process,
});

function Process() {
  return (
    <>
      <PageHero breadcrumb="How We Work" eyebrow="Our Process" title="Seven stages, defined outputs, no black boxes" subtitle="You always know what stage the project is in, what is being produced, who is responsible, and what we need from you to keep moving." />
      <Section>
        <SectionHead eyebrow="Delivery" title="What happens, in order" />
        <div className="mt-12 space-y-5">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 50}>
              <div className="card-hover grid gap-4 rounded-xl border border-border bg-card p-7 md:grid-cols-[90px_1fr_260px]">
                <span className="text-4xl font-extrabold text-primary/25">{p.step}</span>
                <div>
                  <h2 className="text-lg font-bold">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
                <div className="rounded-lg bg-secondary p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">You receive</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.output}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="Communication" title="How we stay in sync" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Named delivery manager", d: "One person owns your engagement end to end and is reachable during your business hours." },
            { t: "Shared Slack channel", d: "Direct access to the engineers building your product, not a ticket queue." },
            { t: "Sprint demo every 2 weeks", d: "Live walkthrough of working software with staging access, on a fixed schedule." },
            { t: "Written status notes", d: "Weekly summary of progress, blockers, decisions needed and budget consumed." },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 60}>
              <div className="h-full rounded-xl border border-border bg-card p-6"><h3 className="text-sm font-bold">{x.t}</h3><p className="mt-2 text-sm text-muted-foreground">{x.d}</p></div>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
