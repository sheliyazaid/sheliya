import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero, Section } from "@/components/site/Blocks";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Get a Quote / Book a Consultation | SHELIYA" },
      { name: "description", content: "Request a free project estimate or book a 30-minute consultation with SHELIYA. NDA signed before any detailed discussion." },
      { property: "og:title", content: "Get a Quote | SHELIYA" },
      { property: "og:description", content: "Free, no-obligation project estimate within two working days." },
    ],
  }),
  component: Quote,
});

function Quote() {
  return (
    <>
      <PageHero breadcrumb="Get a Quote" eyebrow="Get a Quote" title="A free, written estimate — with the assumptions attached" subtitle="Share what you know so far. Even a rough idea is enough for us to come back with scope options, a timeline and a price band." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-xl font-extrabold">What happens next</h2>
            <ol className="mt-6 space-y-5">
              {[
                { t: "We read it properly", d: "A delivery lead reviews your request, not a sales bot. Usually within one working day." },
                { t: "A 30-minute call", d: "We ask about goals, constraints and budget reality. NDA first if you prefer." },
                { t: "Written proposal", d: "Scope options, timeline, team composition, price and stated assumptions." },
                { t: "You decide, no pressure", d: "If we are not the right fit, we will say so and often point you elsewhere." },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-bold text-primary">{i + 1}</span>
                  <div><p className="text-sm font-bold">{s.t}</p><p className="mt-1 text-sm text-muted-foreground">{s.d}</p></div>
                </li>
              ))}
            </ol>
            <div className="mt-8 space-y-2.5">
              {["NDA available before discussion", "No obligation, no retainer to talk", "You own everything we produce"].map((t) => (
                <p key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="size-4 text-primary" />{t}</p>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-bold">Project enquiry</h2>
            <p className="mt-1 text-sm text-muted-foreground">All fields help us give a sharper estimate.</p>
            <ContactForm withBudget />
          </div>
        </div>
      </Section>
    </>
  );
}
