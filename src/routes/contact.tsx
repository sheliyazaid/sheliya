import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { COMPANY } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SHELIYA — Offices in India, UAE & USA" },
      { name: "description", content: "Talk to SHELIYA about your project. Offices in Ahmedabad, Dubai and San Francisco. Written response within two working days." },
      { property: "og:title", content: "Contact SHELIYA" },
      { property: "og:description", content: "Reach our team in Ahmedabad, Dubai or San Francisco." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero breadcrumb="Contact Us" eyebrow="Contact" title="Tell us what you are trying to build" subtitle="Send a short description of the problem. You will get a written reply with next steps, not an automated brochure." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <SectionHead eyebrow="Reach us" title="Direct contact details" />
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-3"><Phone className="size-4 text-primary" /><a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="hover:text-primary">{COMPANY.phone}</a></p>
              <p className="flex items-center gap-3"><Mail className="size-4 text-primary" /><a href={`mailto:${COMPANY.email}`} className="hover:text-primary">{COMPANY.email}</a></p>
              <p className="flex items-center gap-3"><Clock className="size-4 text-primary" />{COMPANY.hours}</p>
            </div>
            <div className="grid gap-4">
              {COMPANY.offices.map((o) => (
                <Reveal key={o.city}>
                  <div className="rounded-xl border border-border bg-card p-6">
                    <h3 className="flex items-center gap-2 text-sm font-bold"><MapPin className="size-4 text-primary" />{o.city}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{o.line}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{o.phone}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-bold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">We reply within two working days.</p>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
