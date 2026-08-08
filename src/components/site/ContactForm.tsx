import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm({ withBudget = false }: { withBudget?: boolean }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mt-8 rounded-lg border border-primary/40 bg-brand-soft p-6 text-center">
        <CheckCircle2 className="mx-auto size-8 text-primary" />
        <p className="mt-3 text-sm font-bold">Thanks — your enquiry has been recorded.</p>
        <p className="mt-1 text-sm text-muted-foreground">A delivery lead will reply within two working days.</p>
      </div>
    );
  }

  const field = "mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary";

  return (
    <form className="mt-6 space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Full name<input required name="name" className={field} placeholder="Your name" /></label>
        <label className="block text-sm font-medium">Work email<input required type="email" name="email" className={field} placeholder="you@company.com" /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Company<input name="company" className={field} placeholder="Company name" /></label>
        <label className="block text-sm font-medium">Phone<input name="phone" className={field} placeholder="+91 ..." /></label>
      </div>
      <label className="block text-sm font-medium">
        Service needed
        <select name="service" className={field} defaultValue="">
          <option value="" disabled>Select a service</option>
          {["Web Development","Mobile App Development","UI/UX Design","E-Commerce","Digital Marketing & SEO","Cloud & DevOps","AI & Data","QA & Testing","Not sure yet"].map((s) => (<option key={s}>{s}</option>))}
        </select>
      </label>
      {withBudget ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Budget range
            <select name="budget" className={field} defaultValue="">
              <option value="" disabled>Select a range</option>
              {["Under ₹2 lakh","₹2–5 lakh","₹5–15 lakh","₹15–50 lakh","₹50 lakh+","Not decided"].map((b) => (<option key={b}>{b}</option>))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Timeline
            <select name="timeline" className={field} defaultValue="">
              <option value="" disabled>Select a timeline</option>
              {["ASAP","1–3 months","3–6 months","6+ months","Exploring"].map((b) => (<option key={b}>{b}</option>))}
            </select>
          </label>
        </div>
      ) : null}
      <label className="block text-sm font-medium">Project details<textarea required name="message" rows={5} className={field} placeholder="What are you trying to build or fix?" /></label>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lift">
        Send enquiry <ArrowRight className="size-4" />
      </button>
      <p className="text-xs text-muted-foreground">By submitting you agree to our privacy policy. We never share your details.</p>
    </form>
  );
}
