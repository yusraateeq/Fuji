"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/app/data/content";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="eyebrow text-slate-500" style={{ fontSize: "11px" }}>
            FULL NAME
          </label>
          <input id="name" name="name" type="text" required className="ff-field" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="eyebrow text-slate-500" style={{ fontSize: "11px" }}>
            EMAIL
          </label>
          <input id="email" name="email" type="email" required className="ff-field" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="eyebrow text-slate-500" style={{ fontSize: "11px" }}>
            PHONE
          </label>
          <input id="phone" name="phone" type="tel" className="ff-field" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="eyebrow text-slate-500" style={{ fontSize: "11px" }}>
            SUBJECT
          </label>
          <select id="subject" name="subject" className="ff-field">
            <option>Passenger Elevators</option>
            <option>Home Elevators</option>
            <option>Escalators & Moving Walks</option>
            <option>After-Sales & Maintenance</option>
            <option>Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className="eyebrow text-slate-500" style={{ fontSize: "11px" }}>
            MESSAGE
          </label>
          <textarea id="message" name="message" rows={5} required className="ff-field resize-none" />
        </div>
        <div className="sm:col-span-2 flex flex-col items-start gap-4">
          <button
            type="submit"
            className="group inline-flex items-center gap-4 bg-[#2563EB] text-white px-8 py-4 eyebrow hover:bg-[#1d4ed8] transition-colors"
          >
            SEND MESSAGE
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          {submitted && (
            <p
              className="eyebrow text-[#2563EB]"
              style={{ fontSize: "12px" }}
            >
              Thank you — please also reach us directly at {CONTACT.email} or {CONTACT.phone}.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
