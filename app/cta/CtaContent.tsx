"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { CONTACT } from "@/app/data/content";

const STEPS = [
  {
    num: "01",
    title: "SHARE YOUR REQUIREMENTS",
    desc: "Tell us about your building, floors, and traffic needs.",
  },
  {
    num: "02",
    title: "GET A TAILORED SOLUTION",
    desc: "Our team recommends the right system and delivers a proposal.",
  },
  {
    num: "03",
    title: "WE DELIVER & SUPPORT",
    desc: "From installation to after-sales support, we stay with you.",
  },
];

export default function CtaContent() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".cta-eyebrow", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.1)
        .fromTo(
          ".cta-line",
          { opacity: 0, y: 80, skewY: 3 },
          { opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.12 },
          0.25
        )
        .fromTo(".cta-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.4")
        .fromTo(
          ".cta-steps",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          "-=0.3"
        )
        .fromTo(".cta-contact", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(".cta-nav", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.2");
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-[#071324] text-white flex flex-col overflow-hidden"
    >
      {/* grid overlay */}
      <div className="absolute inset-0 opacity-[0.07] arch-grid pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#2563EB]" />

      <div className="relative flex-1 flex flex-col px-8 md:px-16 lg:px-24 pt-28 md:pt-32 pb-12">
        {/* top row */}
        <div className="flex items-center justify-between">
          <div className="cta-eyebrow flex items-center gap-3 opacity-0">
            <div className="w-8 h-px bg-[#2563EB]" />
            <span className="eyebrow text-[#60a5fa]">START YOUR PROJECT</span>
          </div>
          <Link href="/" className="cta-nav eyebrow text-slate-400 hover:text-white transition-colors opacity-0">
            ← BACK TO HOME
          </Link>
        </div>

        {/* main title */}
        <div className="flex-1 flex flex-col justify-center py-16">
          <h1 className="display" style={{ fontSize: "clamp(64px, 12vw, 170px)" }}>
            <span className="cta-line block opacity-0 overflow-hidden">LET&apos;S</span>
            <span className="cta-line block opacity-0 overflow-hidden">
              BUILD <span className="text-[#2563EB]">TOGETHER</span>
            </span>
          </h1>

          <p className="cta-sub body-text text-slate-400 max-w-lg mt-8 border-l-2 border-[#2563EB]/40 pl-6 opacity-0">
            Total solution for vertical transportation. Share your requirements and
            our team will craft the right system for your project.
          </p>

          {/* steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {STEPS.map((s) => (
              <div key={s.num} className="cta-steps opacity-0">
                <div className="eyebrow text-[#2563EB]" style={{ fontSize: "11px" }}>
                  {s.num}
                </div>
                <div className="h-px bg-white/15 my-4" />
                <div className="subheading text-white mb-2" style={{ fontSize: "14px", letterSpacing: "0.06em" }}>
                  {s.title}
                </div>
                <p className="text-slate-400" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* contact + nav */}
        <div className="cta-contact opacity-0 flex flex-col md:flex-row md:items-center justify-between gap-8 border-t border-white/10 pt-8">
          <div>
            <div className="eyebrow text-slate-500 mb-3" style={{ fontSize: "11px" }}>
              REACH US DIRECTLY
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
              <a
                href={CONTACT.phoneHref}
                className="display text-white hover:text-[#60a5fa] transition-colors"
                style={{ fontSize: "clamp(20px, 3vw, 36px)" }}
              >
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.emailHref}
                className="body-text text-slate-300 hover:text-white transition-colors"
                style={{ fontSize: "15px" }}
              >
                {CONTACT.email}
              </a>
              <span className="body-text text-slate-500" style={{ fontSize: "15px" }}>
                {CONTACT.address}
              </span>
            </div>
          </div>
        </div>

        <div className="cta-nav opacity-0 flex flex-wrap gap-x-10 gap-y-4 mt-10 pt-6 border-t border-white/10">
          {[
            { label: "PRODUCTS", href: "/products" },
            { label: "SERVICES", href: "/services" },
            { label: "SOLUTIONS", href: "/solutions" },
            { label: "PROJECTS", href: "/projects" },
            { label: "ABOUT", href: "/about" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="eyebrow text-slate-500 hover:text-[#60a5fa] transition-colors"
              style={{ fontSize: "11px" }}
            >
              {l.label} →
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
