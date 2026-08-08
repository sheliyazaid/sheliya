import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { projectImage } from "@/components/site/images";
import { PROJECTS, type Project } from "@/data/site";

export const Route = createFileRoute("/case-studies/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Case study not found | SHELIYA" }, { name: "robots", content: "noindex" }] };
    const { project } = loaderData as { project: Project };
    return {
      meta: [
        { title: `${project.title} — Case Study | SHELIYA` },
        { name: "description", content: project.summary },
        { property: "og:title", content: `${project.title} — Case Study` },
        { property: "og:description", content: project.summary },
      ],
    };
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project } = Route.useLoaderData() as { project: Project };
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  return (
    <>
      <PageHero breadcrumb={project.client} eyebrow={`${project.industry} · ${project.category}`} title={project.title} subtitle={project.summary} />
      <Section>
        <div className="overflow-hidden rounded-2xl border border-border shadow-card">
          <img src={projectImage(project.image)} alt={`${project.title} hero`} width={1200} height={800} className="w-full object-cover" />
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <Reveal key={m.label}><div className="rounded-xl border border-border bg-card p-6 text-center"><p className="text-3xl font-extrabold text-primary">{m.value}</p><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{m.label}</p></div></Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionHead eyebrow="The challenge" title="Where things stood before" />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{project.challenge}</p>
            <h3 className="mt-12 text-xl font-extrabold">What we did</h3>
            <ul className="mt-5 space-y-4">
              {project.solution.map((s) => (
                <li key={s} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base"><Check className="mt-1 size-4 shrink-0 text-primary" />{s}</li>
              ))}
            </ul>
            <h3 className="mt-12 text-xl font-extrabold">The outcome</h3>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{project.outcome}</p>
          </div>
          <aside className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Project facts</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-muted-foreground">Client</dt><dd className="font-semibold">{project.client}</dd></div>
                <div><dt className="text-muted-foreground">Industry</dt><dd className="font-semibold">{project.industry}</dd></div>
                <div><dt className="text-muted-foreground">Engagement</dt><dd className="font-semibold">{project.category}</dd></div>
                <div><dt className="text-muted-foreground">Duration</dt><dd className="font-semibold">{project.duration}</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Technology</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((t) => (<li key={t} className="rounded-md bg-secondary px-2.5 py-1 text-xs text-muted-foreground">{t}</li>))}
              </ul>
            </div>
            <Link to="/quote" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">Start a similar project <ArrowRight className="size-4" /></Link>
          </aside>
        </div>
      </Section>
      <Section muted>
        <SectionHead eyebrow="More work" title="Other case studies" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link to="/case-studies/$slug" params={{ slug: p.slug }} className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.industry}</span>
                <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
