import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Globe,
  Smartphone,
  PenTool,
  ShoppingCart,
  TrendingUp,
  Cloud,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { PROCESS, SERVICES } from "@/data/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Web, Mobile, Cloud, AI & Marketing | SHELIYA" },
      {
        name: "description",
        content:
          "Explore SHELIYA services: web development, mobile apps, UI/UX design, e-commerce, digital marketing, cloud & DevOps, AI engineering and QA testing.",
      },
      { property: "og:title", content: "Services | SHELIYA Digital Agency" },
      {
        property: "og:description",
        content: "Eight delivery practices under one roof — design, engineering, QA, cloud, data and growth.",
      },
    ],
  }),
  component: Services,
});

const ICONS: Record<string, typeof Globe> = {
  Globe,
  Smartphone,
  PenTool,
  ShoppingCart,
  TrendingUp,
  Cloud,
  Sparkles,
  ShieldCheck,
};

const MODELS = [
  { title: "Fixed scope, fixed price", text: "Best when requirements are clear and stable. You get a defined deliverable, timeline and price with a written change process.", fit: "Websites, migrations, defined MVPs" },
  { title: "Sprint-based (time & materials)", text: "Best for evolving products. Two-week sprints, transparent hours, priorities re-set every cycle with you in the room.", fit: "Products in active discovery" },
  { title: "Dedicated team", text: "A full-time pod of engineers, designers and QA working only on your roadmap, managed by our delivery lead.", fit: "Long-running platforms and scale-ups" },
];

function Services() {
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow="Our Services"
        title="Everything needed to take a digital product from idea to production — and keep it there"
        subtitle="Eight practices, one delivery process. You get a single accountable team instead of coordinating a designer, a dev shop, a QA vendor and a marketing agency who all blame each other."
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">
            Request a proposal <ArrowRight className="size-4" />
          </Link>
          <Link to="/pricing" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
            See pricing
          </Link>
        </div>
      </PageHero>

      <Section>
        <SectionHead
          eyebrow="Capabilities"
          title="Pick a practice to see scope, deliverables and typical timelines"
          text="Each service page includes what is included, the stack we use, what you receive at the end and the questions clients ask most."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Globe;
            return (
              <Reveal key={s.slug} delay={i * 50}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="card-hover flex h-full gap-5 rounded-xl border border-border bg-card p-7"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-soft text-primary">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.offerings.slice(0, 3).map((o) => (
                        <li key={o.title} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
                          {o.title}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      View service details <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section muted>
        <SectionHead eyebrow="Engagement models" title="Three ways to work with us" text="We recommend a model based on how well-defined your scope is, not on what is most profitable for us." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {MODELS.map((m, i) => (
            <Reveal key={m.title} delay={i * 70}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-7">
                <h3 className="text-base font-bold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                <p className="mt-5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-primary">
                  Best for: {m.fit}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead center eyebrow="Delivery" title="The same process runs behind every service" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.slice(0, 4).map((p, i) => (
            <Reveal key={p.step} delay={i * 60}>
              <div className="h-full rounded-xl border border-border bg-card p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Step {p.step}</span>
                <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/process" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">
            Read the full process <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <CTA title="Not sure which service you need?" text="Describe the problem and we will tell you what is actually required — sometimes that is less than you expected." />
    </>
  );
}
