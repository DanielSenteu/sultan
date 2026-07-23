"use client";

import { useState } from "react";
import { WA_NUMBER } from "@/lib/constants";

type FormState = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const subjects = [
  "I am interested in a car",
  "I want to apply for financing",
  "General enquiry",
  "Other",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    // Build a WhatsApp message as the delivery method until a backend is set up
    const msg = encodeURIComponent(
      `New enquiry from Sultan Autohub website:\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`
    );
    const waUrl = `https://wa.me/${WA_NUMBER}?text=${msg}`;

    // Simulate brief delay then redirect to WhatsApp
    await new Promise((r) => setTimeout(r, 600));
    setStatus("sent");
    window.open(waUrl, "_blank");
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20 px-8 border-2 border-gold/30 rounded-2xl bg-gold/5">
        <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-3xl text-navy tracking-wide mb-2">MESSAGE SENT</h3>
        <p className="text-gray-500 text-sm max-w-xs">
          Your message has been sent via WhatsApp. We will get back to you shortly.
        </p>
        <button
          onClick={() => { setStatus("idle"); setForm({ name: "", phone: "", email: "", subject: "", message: "" }); }}
          className="mt-6 text-sm font-semibold text-gold hover:text-gold-dark transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-bold text-navy tracking-widest uppercase mb-2">
            Full Name <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="John Kamau"
            className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-navy text-sm placeholder:text-gray-300 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-bold text-navy tracking-widest uppercase mb-2">
            Phone Number <span className="text-gold">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="0712 345 678"
            className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-navy text-sm placeholder:text-gray-300 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-xs font-bold text-navy tracking-widest uppercase mb-2">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@example.com"
          className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-navy text-sm placeholder:text-gray-300 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-xs font-bold text-navy tracking-widest uppercase mb-2">
          Subject <span className="text-gold">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={form.subject}
          onChange={handleChange}
          className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-navy text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all appearance-none bg-white"
        >
          <option value="" disabled>Select a subject...</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-xs font-bold text-navy tracking-widest uppercase mb-2">
          Message <span className="text-gold">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what you are looking for, or ask us anything..."
          className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-navy text-sm placeholder:text-gray-300 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full flex items-center justify-center gap-2 bg-navy text-white font-bold text-base py-4 rounded-xl hover:bg-navy-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center">
        Your message will be delivered via WhatsApp for the fastest response.
      </p>

    </form>
  );
}
