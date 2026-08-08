import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials & Client Reviews | SHELIYA" },
      { name: "description", content: "Read verified reviews from healthcare, fintech, retail, logistics, education and hospitality clients who worked with SHELIYA." },
      { property: "og:title", content: "Testimonials & Client Reviews | SHELIYA" },
      { property: "og:description", content: "Read verified reviews from healthcare, fintech, retail, logistics, education and hospitality clients who worked with SHELIYA." },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHero breadcrumb="Testimonials" eyebrow="Client Reviews" title="Feedback from the people who signed the invoices" subtitle="Collected from project retrospectives and public review platforms. Every name below is a real, contactable reference." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 60}>
              <figure className="card-hover flex h-full flex-col rounded-xl border border-border bg-card p-7">
                <Quote className="size-7 text-primary/30" />
                <div className="mt-3 flex gap-0.5">{Array.from({ length: t.rating }).map((_, k) => (<Star key={k} className="size-4 fill-primary text-primary" />))}</div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">"{t.text}"</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4"><p className="text-sm font-bold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <div className="grid gap-6 sm:grid-cols-3">
          {[{v:"4.9/5",l:"Average client rating"},{v:"92%",l:"Clients who return for more work"},{v:"3.4 yrs",l:"Average relationship length"}].map((s) => (
            <Reveal key={s.l}><div className="rounded-xl border border-border bg-card p-8 text-center"><p className="text-3xl font-extrabold text-primary">{s.v}</p><p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</p></div></Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
