import { useState, type FormEvent } from "react";
import { Button } from "./Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const company = String(fd.get("company") || "");
    const message = String(fd.get("message") || "");
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`
    );
    // mailto fallback — wire to backend later
    window.location.href = `mailto:hello@cloudbilling.example?subject=${encodeURIComponent(
      "Demo request from " + name
    )}&body=${body}`;
    setSent(true);
  }

  const inputCls =
    "w-full h-11 rounded-xl border border-border bg-surface px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name</label>
          <input id="name" name="name" required className={inputCls} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">Work email</label>
          <input id="email" name="email" type="email" required className={inputCls} placeholder="jane@company.com" />
        </div>
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-medium mb-1.5">Company</label>
        <input id="company" name="company" className={inputCls} placeholder="Acme Wholesale Co." />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1.5">How can we help?</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary"
          placeholder="Tell us about your business — number of users, locations, modules you'd like to enable…"
        />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <Button type="submit" size="lg">Request demo</Button>
        <p className="text-xs text-muted-foreground">
          Or email <a className="text-primary font-medium" href="mailto:hello@cloudbilling.example">hello@cloudbilling.example</a> · +1 (555) 010-2025
        </p>
      </div>
      {sent && <p className="text-sm text-cta-secondary">Opening your email client… (form can be wired to a backend later.)</p>}
    </form>
  );
}

