import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Target, Eye, Heart, Building2 } from "lucide-react";
import { CTA, PageHero, Section, SectionHead, StatStrip } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { aboutImg, IMAGES } from "@/components/site/images";
import { COMPANY, STATS, WHY_US } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SHELIYA — Our Story, Values & Leadership" },
      {
        name: "description",
        content:
          "Founded in 2015, SHELIYA has grown to 180+ specialists delivering 650+ digital projects across 38 countries. Read our story, values and delivery philosophy.",
      },
      { property: "og:title", content: "About SHELIYA — Our Story & Values" },
      {
        property: "og:description",
        content: "A digital agency built around senior teams, written estimates and transparent delivery.",
      },
    ],
  }),
  component: About,
});

const MILESTONES = [
  { year: "2015", title: "Founded in Ahmedabad", text: "Started as a four-person web studio in a single rented room, taking on small business websites." },
  { year: "2017", title: "First enterprise client", text: "Delivered a logistics operations portal that is still in production today, and hired our first dedicated QA team." },
  { year: "2019", title: "Mobile practice launched", text: "Added native and cross-platform app development after client demand outgrew our web-only offering." },
  { year: "2021", title: "Cloud & DevOps division", text: "Formalised infrastructure work into a standalone practice with certified AWS and Azure architects." },
  { year: "2023", title: "Dubai and SF offices", text: "Opened client-facing offices to serve Gulf and North American accounts within their business hours." },
  { year: "2025", title: "AI & data engineering", text: "Built a dedicated applied-AI team after two years of shipping production ML features for clients." },
  { year: "2026", title: "180+ people, 38 countries", text: "Now a full-service product engineering partner with an average client relationship of over three years." },
];

const VALUES = [
  { icon: Target, title: "Say the difficult thing early", text: "If a deadline is unrealistic or a feature is a bad idea, you hear it in week one — not in the retrospective." },
  { icon: Eye, title: "Default to transparency", text: "Shared boards, staging access, honest status. Nobody should have to ask what is happening on their project." },
  { icon: Heart, title: "Craft over shortcuts", text: "We would rather cut scope than ship something we would be embarrassed to have our name on." },
  { icon: Building2, title: "Build for the handover", text: "Documentation, clean code and training so your team can run the product without us if you choose to." },
];

function About() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow="About SHELIYA"
        title="A digital agency built by engineers who got tired of bad agency experiences"
        subtitle="We started SHELIYA in 2015 with one rule: no promises we cannot document. Eleven years later that rule still decides which projects we take and how we run them."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Our story" title="From a four-person studio to a 180-person product partner" />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                SHELIYA began in {COMPANY.founded} in a single room in Ahmedabad. Our founder had spent a decade
                building enterprise platforms and kept seeing the same pattern: capable engineers producing poor
                outcomes because scope was vague, communication was thin and nobody owned the result.
              </p>
              <p>
                The first version of the company was a reaction to that. Written estimates with stated assumptions.
                Demos every two weeks whether the news was good or bad. Clients owning their code from the first commit.
                Those were commercial disadvantages at the time — they cost us fast-signing deals — but they built a
                referral engine that still drives most of our new business.
              </p>
              <p>
                Today we are a cross-functional team of {`${180}`}+ engineers, designers, QA specialists, cloud
                architects and growth strategists working across three offices. We have delivered more than 650
                projects for clients in 38 countries, from seed-stage products to platforms handling millions of daily
                transactions.
              </p>
              <p>
                What has not changed is the operating model: senior people on the work, one accountable delivery
                manager per engagement, and a strong preference for long relationships over one-off builds.
              </p>
            </div>
          </div>
          <Reveal>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                <img src={aboutImg} alt="SHELIYA engineering team at work" width={1200} height={900} loading="lazy" className="w-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                  <img src={IMAGES.abstract} alt="Abstract technology visual" width={1400} height={800} loading="lazy" className="h-40 w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                  <img src={IMAGES.abstract} alt="Product design work" width={1200} height={800} loading="lazy" className="h-40 w-full object-cover" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section muted>
        <StatStrip items={STATS} />
      </Section>

      <Section>
        <SectionHead center eyebrow="Mission & vision" title="What we are actually trying to do" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-border bg-card p-8">
              <h3 className="text-lg font-bold">Our mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To make high-quality software engineering accessible to businesses that cannot build a large in-house
                team — with the transparency, ownership and documentation of an internal department rather than a
                vendor.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-xl border border-border bg-card p-8">
              <h3 className="text-lg font-bold">Our vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                To be the partner companies keep for a decade rather than a project — the team that knows their domain,
                their systems and their constraints well enough to advise, not just execute.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 60}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                <span className="grid size-11 place-items-center rounded-lg bg-brand-soft text-primary">
                  <v.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-sm font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHead eyebrow="Milestones" title="Eleven years, one step at a time" />
        <ol className="mt-12 space-y-6 border-l-2 border-border pl-6">
          {MILESTONES.map((m, i) => (
            <Reveal key={m.year} delay={i * 50} as="li">
              <div className="relative">
                <span className="absolute -left-[33px] top-1.5 size-3.5 rounded-full border-2 border-primary bg-background" />
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{m.year}</p>
                <h3 className="mt-1 text-base font-bold">{m.title}</h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead eyebrow="Working with us" title="What clients tell us is different" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((w, i) => (
            <Reveal key={w.title} delay={i * 60}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                <h3 className="text-sm font-bold">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/team" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">
            Meet the team <ArrowRight className="size-4" />
          </Link>
          <Link to="/careers" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
            Work with us
          </Link>
        </div>
      </Section>

      <CTA />
    </>
  );
}
