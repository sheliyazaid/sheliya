import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, ArrowLeft } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { SERVICES, type Service } from "@/data/site";
import { IMAGES } from "@/components/site/images";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found | SHELIYA" }, { name: "robots", content: "noindex" }] };
    }
    const { service } = loaderData;
    return {
      meta: [
        { title: `${service.title} Services | SHELIYA` },
        { name: "description", content: service.short },
        { property: "og:title", content: `${service.title} | SHELIYA` },
        { property: "og:description", content: service.short },
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData() as { service: Service };
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <PageHero breadcrumb={service.title} eyebrow="Service" title={service.title} subtitle={service.short}>
        <div className="flex flex-wrap gap-3">
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">
            Get an estimate <ArrowRight className="size-4" />
          </Link>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
            <ArrowLeft className="size-4" /> All services
          </Link>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionHead eyebrow="Overview" title={`How we approach ${service.title.toLowerCase()}`} />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {service.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h3 className="mt-12 text-xl font-extrabold">What's included</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {service.offerings.map((o, i) => (
                <Reveal key={o.title} delay={i * 60}>
                  <div className="card-hover h-full rounded-xl border border-border bg-card p-6">
                    <h4 className="text-sm font-bold">{o.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <h3 className="mt-12 text-xl font-extrabold">Frequently asked</h3>
            <div className="mt-6 space-y-4">
              {service.faqs.map((f) => (
                <Reveal key={f.q}>
                  <div className="rounded-xl border border-border bg-card p-6">
                    <h4 className="text-sm font-bold">{f.q}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-border shadow-card">
              <img src={IMAGES.abstract} alt={`${service.title} illustration`} width={1400} height={800} loading="lazy" className="h-44 w-full object-cover" />
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Technology</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.tech.map((t) => (
                  <li key={t} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">What you receive</h3>
              <ul className="mt-4 space-y-2.5">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Engagement model</h3>
              <p className="mt-3 text-sm text-muted-foreground">{service.engagement}</p>
              <Link
                to="/quote"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift"
              >
                Request a quote <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <Section muted>
        <SectionHead eyebrow="Related" title="Other services teams pair this with" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-6"
              >
                <h3 className="text-sm font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Explore <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA title={`Planning a ${service.title.toLowerCase()} project?`} />
    </>
  );
}
