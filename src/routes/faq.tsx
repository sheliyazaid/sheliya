import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CTA, PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { FAQS } from "@/data/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Working With SHELIYA" },
      { name: "description", content: "Answers on pricing, timelines, IP ownership, NDAs, support, taking over existing projects, communication and time zones." },
      { property: "og:title", content: "FAQ — Working With SHELIYA" },
      { property: "og:description", content: "Answers on pricing, timelines, IP ownership, NDAs, support, taking over existing projects, communication and time zones." },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageHero breadcrumb="FAQ" eyebrow="Frequently Asked Questions" title="The questions we get on almost every first call" subtitle="If something is not answered here, ask us directly — we will give you a straight answer rather than a discovery call." />
      <Section>
        <div className="mx-auto max-w-4xl space-y-4">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 35}>
              <details className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <summary className="cursor-pointer list-none text-sm font-bold marker:hidden">{f.q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
