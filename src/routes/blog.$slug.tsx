import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CTA, PageHero, Section } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { POSTS } from "@/data/site";

type Post = (typeof POSTS)[number];

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found | SHELIYA" }, { name: "robots", content: "noindex" }] };
    const { post } = loaderData as { post: Post };
    return {
      meta: [
        { title: `${post.title} | SHELIYA Insights` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post } = Route.useLoaderData() as { post: Post };
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <PageHero breadcrumb="Insights" eyebrow={post.category} title={post.title} subtitle={`${post.author} · ${post.date} · ${post.read}`} />
      <Section>
        <article className="mx-auto max-w-3xl space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {post.body.map((p) => (<p key={p}>{p}</p>))}
        </article>
      </Section>
      <Section muted>
        <h2 className="text-xl font-extrabold">More insights</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {more.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link to="/blog/$slug" params={{ slug: p.slug }} className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                <h3 className="mt-2 text-base font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Read <ArrowRight className="size-3.5" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
