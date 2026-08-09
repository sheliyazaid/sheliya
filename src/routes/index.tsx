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
  Star,
  Quote,
  Play,
  CheckCircle2,
} from "lucide-react";
import { CTA, Marquee, PageHero, Section, SectionHead, StatStrip } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { IMAGES, aboutImg, projectImage } from "@/components/site/images";
import { CLIENTS, INDUSTRIES, POSTS, PROCESS, PROJECTS, SERVICES, STATS, TESTIMONIALS, WHY_US } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SHELIYA — Web, Mobile & Digital Agency in Ahmedabad" },
      {
        name: "description",
        content:
          "SHELIYA is a full-service digital agency delivering web development, mobile apps, UI/UX design, cloud, AI and marketing. 650+ projects across 38 countries since 2015.",
      },
      { property: "og:title", content: "SHELIYA — Web, Mobile & Digital Agency" },
      {
        property: "og:description",
        content: "Web, mobile, cloud, design and growth services from a team of 180+ engineers and designers.",
      },
    ],
  }),
  component: Home,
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

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-gradient text-ink-foreground">
        <div className="absolute inset-0 grid-lines opacity-70" aria-hidden />
        <div className="absolute -left-32 top-10 size-96 rounded-full bg-primary/20 blur-3xl animate-float" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary animate-rise">
              Founded 2025 • Custom Digital Solutions
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl animate-rise">
              From Business Ideas to Powerful Digital Products
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg animate-rise">
              SHELIYA is a software development agency focused on creating modern digital
              solutions for businesses. From responsive websites and e-commerce platforms
              to SaaS products, ERP systems, CRM solutions and custom web applications,
              we build software that simplifies operations, improves productivity and
              supports long-term business growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-rise">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
              >
                Get a Free Quote <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                <Play className="size-4" /> See Our Work
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-xs text-ink-muted">
              {[
                "Custom-built for your business",
                "Scalable & modern architecture",
                "Complete source code ownership"
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-lift">
              <img
                src={IMAGES.hero}
                alt="SHELIYA team collaborating on a digital product in the studio"
                width={1600}
                height={1008}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-xl border border-white/10 bg-ink/90 p-4 backdrop-blur sm:block">
              <p className="text-2xl font-extrabold text-primary">7%</p>
              <p className="text-[11px] uppercase tracking-wider text-ink-muted">Core Services</p>
            </div>
            {/* <div className="absolute -right-3 -top-5 hidden rounded-xl border border-white/10 bg-ink/90 p-4 backdrop-blur sm:block">
              <p className="text-2xl font-extrabold text-primary">180+</p>
              <p className="text-[11px] uppercase tracking-wider text-ink-muted">In-house specialists</p>
            </div> */}
          </div>
        </div>
      </section>

      <div className="border-y border-border bg-secondary py-8">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Trusted by teams across healthcare, finance, retail and logistics
          </p>
          <Marquee items={CLIENTS} />
        </div>
      </div>

      <Section>
        <StatStrip items={STATS} />
      </Section>

      <Section muted>
        <SectionHead
          eyebrow="What we do"
          title="Eight practices, one accountable delivery team"
          text="Most clients start with one service and expand. Because design, engineering, QA, cloud and growth sit under one roof, nothing falls between vendors."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon] ?? Globe;
            return (
              <Reveal key={s.slug} delay={i * 60}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-6"
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-brand-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Learn more <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <img
                src={aboutImg}
                alt="SHELIYA engineers reviewing code during a sprint"
                width={1200}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHead
              eyebrow="Why SHELIYA"
              title="The unglamorous things that make projects actually land"
              text="Agencies rarely fail on talent. They fail on communication, scope drift and handovers. We built our process around those three failure points."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {WHY_US.map((w, i) => (
                <Reveal key={w.title} delay={i * 60}>
                  <h3 className="flex items-start gap-2 text-sm font-bold">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" /> {w.title}
                  </h3>
                  <p className="mt-1.5 pl-6 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                </Reveal>
              ))}
            </div>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline"
            >
              More about the company <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Section muted>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Selected work"
            title="Projects with numbers attached"
            text="Every engagement below has a documented before and after. Open any case study for the full story."
          />
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            View all work <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link
                to="/case-studies/$slug"
                params={{ slug: p.slug }}
                className="card-hover group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={projectImage(p.image)}
                    alt={`${p.title} project preview`}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {p.industry} · {p.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-5 flex gap-5 border-t border-border pt-4">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <p className="text-lg font-extrabold text-primary">{m.value}</p>
                        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          center
          eyebrow="How we work"
          title="A seven-stage process you can audit at any point"
          text="No black boxes. You know what stage we are in, what is being produced, and what is needed from you."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.slice(0, 4).map((p, i) => (
            <Reveal key={p.step} delay={i * 70}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                <span className="text-3xl font-extrabold text-brand-soft" style={{ color: "var(--brand-soft)" }}>
                  {p.step}
                </span>
                <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/process" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">
            See all seven stages <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <Section muted>
        <SectionHead
          eyebrow="Industries"
          title="Domain knowledge we did not have to Google"
          text="Regulated, operational and high-volume environments where getting the details wrong is expensive."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.slice(0, 8).map((ind, i) => (
            <Reveal key={ind.name} delay={i * 50}>
              <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                <h3 className="text-sm font-bold">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ind.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/industries" className="inline-flex items-center gap-2 text-sm font-semibold text-primary link-underline">
            Explore industry expertise <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHead
          center
          eyebrow="Client feedback"
          title="What clients say when we are not in the room"
          text="Reviews collected from Clutch, GoodFirms and direct project retrospectives."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-7">
                <Quote className="size-7 text-primary/30" />
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="size-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">"{t.text}"</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Insights" title="Writing from the team" text="Practical notes from projects, not thought-leadership filler." />
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            All articles <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                <h3 className="mt-2 text-base font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                <p className="mt-5 text-xs text-muted-foreground">
                  {p.date} · {p.read}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
