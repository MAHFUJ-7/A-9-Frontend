"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";

const TOPICS = [
  "Booking help",
  "Listing & approval",
  "Payment or refund",
  "Account & access",
  "Partnership",
  "Something else",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: TOPICS[0],
    message: "",
  });
  const [sending, setSending] = useState(false);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (form.message.trim().length < 10) {
      toast.error("Add a little more detail so we can help properly.");
      return;
    }

    setSending(true);
    const subject = encodeURIComponent(`[${form.topic}] ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:hello@rentforge.io?subject=${subject}&body=${body}`;
    toast.success("Your email app is opening with the message ready to send.");
    setSending(false);
  };

  return (
    <form onSubmit={submit} className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
        <div>
          <h2 className="font-heading text-[16px] font-semibold">Send a message</h2>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            We reply within one business day, Sunday–Thursday.
          </p>
        </div>
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
          <MessageSquare className="size-4" />
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label>
          <span className="field-label">Your name</span>
          <input
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Full name"
            className="field-input"
          />
        </label>
        <label>
          <span className="field-label">Email address</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            className="field-input"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="field-label">What&apos;s this about?</span>
        <select
          value={form.topic}
          onChange={(event) => update("topic", event.target.value)}
          className="field-input"
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-3 block">
        <span className="field-label">Message</span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Booking ID, equipment name and a short description of what you need…"
          className="field-input h-auto py-2.5"
        />
      </label>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
        <p className="max-w-xs text-[10px] leading-4 text-muted-foreground">
          This form opens your email app so the message sends from your own
          address.
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
        >
          {sending ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
          {sending ? "Opening…" : "Compose email"}
        </button>
      </div>

      <div className="mt-4 grid gap-2 border-t border-border pt-4 sm:grid-cols-3">
        {[
          { icon: Mail, label: "Email", value: "hello@rentforge.io", href: "mailto:hello@rentforge.io" },
          { icon: Phone, label: "Phone", value: "+880 1700-000000", href: "tel:+8801700000000" },
          { icon: MapPin, label: "Studio", value: "Dhanmondi, Dhaka", href: null },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <item.icon className="size-3.5 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
                {item.label}
              </p>
              {item.href ? (
                <a href={item.href} className="block truncate text-[10.5px] font-medium hover:text-primary">
                  {item.value}
                </a>
              ) : (
                <p className="truncate text-[10.5px] font-medium">{item.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
