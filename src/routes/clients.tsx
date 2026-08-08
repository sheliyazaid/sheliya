import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { CLIENTS, TESTIMONIALS } from "@/data/site";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients & Trusted By — Companies We Work With | SHELIYA" },
      { name: "description", content: "SHELIYA works with healthcare groups, lenders, retailers, logistics operators, education providers and hotel groups across 38 countries." },
      { property: "og:title", content: "Clients & Trusted By — Companies We Work With | SHELIYA" },
      { property: "og:description", content: "SHELIYA works with healthcare groups, lenders, retailers, logistics operators, education providers and hotel groups across 38 countries." },
    ],
  }),
  component: Clients,
});

function Clients() {
  return (
    <>
      <PageHero breadcrumb="Clients" eyebrow="Trusted By" title="Companies that kept us around after the first project" subtitle="Roughly 92% of our clients commission a second engagement. These are some of the organisations we work with." />
      <Section>
        <SectionHead eyebrow="Client roster" title="Selected clients" />
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <Reveal key={c} delay={i * 30}><div className="grid h-28 place-items-center bg-card px-4 text-center text-sm font-bold text-muted-foreground transition-colors hover:text-primary">{c}</div></Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="Client feedback" title="Why they stayed" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <figure className="h-full rounded-xl border border-border bg-card p-7">
                <blockquote className="text-sm leading-relaxed text-muted-foreground">"{t.text}"</blockquote>
                <figcaption className="mt-5 border-t border-border pt-4"><p className="text-sm font-bold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="mt-10"><Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">Read the case studies <ArrowRight className="size-4" /></Link></div>
      </Section>
      <CTA />
    </>
  );
}
