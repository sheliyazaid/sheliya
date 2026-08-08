import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { TEAM } from "@/data/site";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Leadership & Specialists | SHELIYA" },
      { name: "description", content: "Meet the leadership team behind SHELIYA: engineering, design, delivery, QA and growth specialists with 180+ people across three offices." },
      { property: "og:title", content: "Our Team — Leadership & Specialists | SHELIYA" },
      { property: "og:description", content: "Meet the leadership team behind SHELIYA: engineering, design, delivery, QA and growth specialists with 180+ people across three offices." },
    ],
  }),
  component: Team,
});

function Team() {
  return (
    <>
      <PageHero breadcrumb="Our Team" eyebrow="Our Team" title="The people who will actually be on your project" subtitle="No sales-only handovers. The leads who scope your engagement stay involved through delivery." />
      <Section>
        <SectionHead eyebrow="Leadership" title="Who runs what" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <article className="card-hover h-full rounded-xl border border-border bg-card p-6 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-gradient text-lg font-extrabold text-primary-foreground">{m.initials}</span>
                <h2 className="mt-4 text-base font-bold">{m.name}</h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{m.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="The wider team" title="180+ specialists across three offices" text="Engineering, design, QA, cloud, data and growth. Roughly 70% of our team has been with us for more than three years." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[{n:"92",r:"Engineers"},{n:"26",r:"Designers"},{n:"30",r:"QA specialists"},{n:"32",r:"Cloud, data & growth"}].map((x, i) => (
            <Reveal key={x.r} delay={i * 60}><div className="rounded-xl border border-border bg-card p-6 text-center"><p className="text-3xl font-extrabold text-primary">{x.n}</p><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{x.r}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-10"><Link to="/careers" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">We are hiring <ArrowRight className="size-4" /></Link></div>
      </Section>
      <CTA />
    </>
  );
}
