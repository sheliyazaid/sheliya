import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Blocks";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund & Cancellation Policy | SHELIYA" },
      { name: "description", content: "How cancellations, refunds and retainer terminations are handled for SHELIYA project and retainer engagements." },
      { property: "og:title", content: "Refund & Cancellation Policy | SHELIYA" },
      { property: "og:description", content: "How cancellations, refunds and retainer terminations are handled for SHELIYA project and retainer engagements." },
    ],
  }),
  component: RefundPolicy,
});

const SECTIONS: { h: string; p: string[] }[] = [
  {
    "h": "Overview",
    "p": [
      "We aim to make refunds unnecessary through clear scoping, milestone approvals and fortnightly demos. Where a refund is warranted, this policy explains how it works."
    ]
  },
  {
    "h": "Consultation and discovery",
    "p": [
      "Initial consultations are free. Paid discovery engagements are refundable in full if cancelled at least three working days before the scheduled start date."
    ]
  },
  {
    "h": "Project cancellation by the client",
    "p": [
      "If you cancel before work begins, any advance is refunded in full less transaction charges.",
      "If you cancel mid-project, you are billed for completed and in-progress work up to the cancellation date. Any remaining unearned advance is refunded within 21 working days.",
      "Completed and approved milestones are non-refundable."
    ]
  },
  {
    "h": "Retainers and subscriptions",
    "p": [
      "Monthly retainers may be cancelled with 30 days written notice. The current month is non-refundable as capacity has already been reserved. Unused hours do not carry forward beyond one month unless agreed in writing."
    ]
  },
  {
    "h": "Third-party costs",
    "p": [
      "Amounts already spent on your behalf \u2014 licences, hosting, advertising spend, stock assets, developer accounts and similar \u2014 are non-refundable."
    ]
  },
  {
    "h": "Quality concerns",
    "p": [
      "If deliverables do not meet the agreed specification, notify us within 15 days. We will correct the work at no additional cost. Refunds are considered only if the specification cannot reasonably be met after remediation attempts."
    ]
  },
  {
    "h": "How to request a refund",
    "p": [
      "Email accounts@sheliya.com with your project name, invoice reference and reason. We acknowledge within two working days and complete review within ten working days."
    ]
  },
  {
    "h": "Processing",
    "p": [
      "Approved refunds are issued to the original payment method within 21 working days. Bank or gateway charges, where applicable, are deducted."
    ]
  }
];

function RefundPolicy() {
  return (
    <>
      <PageHero breadcrumb="Refund & Cancellation" eyebrow="Legal" title="Refund & Cancellation Policy" subtitle="What happens commercially if a project or retainer is cancelled." />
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
