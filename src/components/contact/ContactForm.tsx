"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { isValidEmail, isValidPKPhone } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "General enquiry",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  function update(key: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (form.phone && !isValidPKPhone(form.phone))
      next.phone = "Enter a valid Pakistani mobile number, or leave blank.";
    if (form.message.trim().length < 10)
      next.message = "Please share a little more detail (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    setForm(EMPTY);
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center border border-gold/20 bg-ink px-6 py-16 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-gold/10 text-gold">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-serif text-3xl text-ivory">Message received</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">
          Thank you for writing to the house. This is a demo form — no message was actually
          sent and no reply will follow.
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn-outline mt-7">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={submit}
      noValidate
      className="border border-gold/20 bg-ink p-6 sm:p-8"
    >
      <h2 className="font-serif text-2xl text-ivory">Write to us</h2>
      <p className="mt-2 text-xs text-stone">
        Our client care team replies within one working day.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label-lux">Name</label>
          <input
            id="contact-name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="input-lux"
            placeholder="Your name"
          />
          {errors.name && <p className="mt-1.5 text-[11px] text-red-300">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="label-lux">Email</label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="input-lux"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1.5 text-[11px] text-red-300">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="contact-phone" className="label-lux">Phone <span className="text-stone/60">(optional)</span></label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="input-lux"
            placeholder="03XX XXXXXXX"
          />
          {errors.phone && <p className="mt-1.5 text-[11px] text-red-300">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="contact-subject" className="label-lux">Subject</label>
          <select
            id="contact-subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="input-lux"
          >
            <option>General enquiry</option>
            <option>Bridal appointment</option>
            <option>Order support</option>
            <option>Repairs &amp; care</option>
            <option>Press &amp; collaboration</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="label-lux">Message</label>
          <textarea
            id="contact-message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className="input-lux resize-none"
            placeholder="How can we help?"
          />
          {errors.message && <p className="mt-1.5 text-[11px] text-red-300">{errors.message}</p>}
        </div>
      </div>

      <button type="submit" className="btn-gold mt-6 w-full sm:w-auto">
        Send message <Send className="h-3.5 w-3.5" />
      </button>
      <p className="mt-3 text-[10px] text-stone/60">
        Demo form — nothing is transmitted or stored on a server.
      </p>
    </form>
  );
}
