import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Blocks";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | SHELIYA" },
      { name: "description", content: "Terms governing use of the SHELIYA website and our service engagements, including scope, payment, IP ownership and liability." },
      { property: "og:title", content: "Terms & Conditions | SHELIYA" },
      { property: "og:description", content: "Terms governing use of the SHELIYA website and our service engagements, including scope, payment, IP ownership and liability." },
    ],
  }),
  component: Terms,
});

const SECTIONS: { h: string; p: string[] }[] = [
  {
    "h": "Acceptance of terms",
    "p": [
      "By accessing this website or engaging SHELIYA Technologies Pvt. Ltd. for services, you agree to these terms. Where a signed master services agreement exists, that agreement takes precedence."
    ]
  },
  {
    "h": "Services and scope",
    "p": [
      "Services are defined in a written proposal or statement of work. Anything not explicitly listed in that document is outside scope and requires a written change order with associated cost and timeline impact."
    ]
  },
  {
    "h": "Client responsibilities",
    "p": [
      "Timely provision of content, access, approvals and feedback is required. Delays in client dependencies shift delivery timelines correspondingly and may affect cost where resources are held idle."
    ]
  },
  {
    "h": "Payment terms",
    "p": [
      "Unless otherwise stated, projects require 40% advance, 40% at agreed milestone, and 20% before final handover. Retainers are billed monthly in advance. Invoices are payable within 15 days.",
      "Overdue amounts beyond 30 days may attract interest at 1.5% per month and may result in suspension of work."
    ]
  },
  {
    "h": "Intellectual property",
    "p": [
      "On receipt of full payment, all custom code, designs and deliverables created for you transfer to you. Pre-existing SHELIYA tooling, libraries and frameworks remain our property and are licensed to you perpetually for use within the delivered product.",
      "Third-party components remain under their respective licences."
    ]
  },
  {
    "h": "Confidentiality",
    "p": [
      "Both parties agree to keep confidential information private and to use it only for the purposes of the engagement. This obligation survives termination by three years."
    ]
  },
  {
    "h": "Warranties and limitations",
    "p": [
      "We warrant that services will be performed with reasonable professional skill. Defects reported within the stated warranty period are corrected at no cost.",
      "We do not warrant uninterrupted or error-free operation. Our aggregate liability is limited to the fees paid in the three months preceding the claim."
    ]
  },
  {
    "h": "Termination",
    "p": [
      "Either party may terminate with 30 days written notice. Work completed up to the termination date is payable, and we will provide an orderly handover of code, assets and documentation."
    ]
  },
  {
    "h": "Governing law",
    "p": [
      "These terms are governed by the laws of India, with exclusive jurisdiction of the courts at Ahmedabad, Gujarat."
    ]
  }
];

function Terms() {
  return (
    <>
      <PageHero breadcrumb="Terms & Conditions" eyebrow="Legal" title="Terms & Conditions" subtitle="The contractual basis on which we provide services and you use this website." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="text-lg font-extrabold">{s.h}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {s.p.map((t) => (<p key={t}>{t}</p>))}
              </div>
            </section>
          ))}
          <p className="border-t border-border pt-6 text-xs text-muted-foreground">Last updated: 1 August 2026. Questions? Email legal@sheliya.com.</p>
        </div>
      </Section>
    </>
  );
}
