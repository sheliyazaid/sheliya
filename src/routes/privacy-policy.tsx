import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/Blocks";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | SHELIYA" },
      { name: "description", content: "How SHELIYA collects, uses, stores and protects personal information submitted through our website and client engagements." },
      { property: "og:title", content: "Privacy Policy | SHELIYA" },
      { property: "og:description", content: "How SHELIYA collects, uses, stores and protects personal information submitted through our website and client engagements." },
    ],
  }),
  component: PrivacyPolicy,
});

const SECTIONS: { h: string; p: string[] }[] = [
  {
    "h": "Information we collect",
    "p": [
      "We collect information you provide directly \u2014 name, email, phone, company and project details submitted through our contact and quote forms.",
      "We also collect standard technical data such as IP address, browser type, pages visited and referring source through analytics tools."
    ]
  },
  {
    "h": "How we use your information",
    "p": [
      "To respond to enquiries, prepare proposals, deliver contracted services, send invoices, and where you have opted in, share occasional company updates.",
      "We do not sell, rent or trade personal information to third parties under any circumstances."
    ]
  },
  {
    "h": "Legal basis for processing",
    "p": [
      "We process personal data on the basis of legitimate business interest, contractual necessity, or your explicit consent, depending on the interaction."
    ]
  },
  {
    "h": "Cookies and tracking",
    "p": [
      "Our website uses essential cookies for functionality and analytics cookies to understand traffic patterns. You can disable non-essential cookies in your browser at any time without losing site functionality."
    ]
  },
  {
    "h": "Data sharing",
    "p": [
      "We share data only with service providers who help us operate \u2014 hosting, email, analytics and CRM providers \u2014 each bound by confidentiality obligations.",
      "We may disclose information where required by law or valid legal process."
    ]
  },
  {
    "h": "Data retention",
    "p": [
      "Enquiry data is retained for 24 months. Client project data is retained for the duration of the engagement plus seven years to satisfy statutory and tax obligations."
    ]
  },
  {
    "h": "Security",
    "p": [
      "We apply encryption in transit, access controls, least-privilege permissions and regular security reviews. No system is perfectly secure, but we report any breach affecting your data promptly."
    ]
  },
  {
    "h": "Your rights",
    "p": [
      "You may request access, correction, deletion, restriction or portability of your personal data, and may withdraw consent at any time by emailing privacy@sheliya.com. We respond within 30 days."
    ]
  },
  {
    "h": "International transfers",
    "p": [
      "As we operate from India, the UAE and the United States, your data may be processed in these jurisdictions under appropriate contractual safeguards."
    ]
  },
  {
    "h": "Changes to this policy",
    "p": [
      "We may update this policy. Material changes will be reflected in the 'last updated' date and, where appropriate, communicated directly."
    ]
  }
];

function PrivacyPolicy() {
  return (
    <>
      <PageHero breadcrumb="Privacy Policy" eyebrow="Legal" title="Privacy Policy" subtitle="How we handle personal data collected through this website and during client engagements." />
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
