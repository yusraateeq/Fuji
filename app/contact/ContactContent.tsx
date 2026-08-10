"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import SectionHeading from "@/app/components/SectionHeading";
import ContactForm from "./ContactForm";
import { CONTACT, COMPANY } from "@/app/data/content";

export default function ContactContent() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ct-line",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-white">
      <div className="px-8 md:px-16 lg:px-24 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left — info */}
          <div className="lg:w-[40%]">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="LET'S TALK ABOUT\nYOUR PROJECT"
            />
            <div className="mt-10 space-y-8">
              <div className="ct-line">
                <div className="eyebrow text-slate-400 mb-2" style={{ fontSize: "11px" }}>
                  HEADQUARTERS
                </div>
                <p className="body-text text-[#0f172a]" style={{ fontSize: "17px" }}>
                  {CONTACT.address}
                </p>
              </div>
              <div className="ct-line">
                <div className="eyebrow text-slate-400 mb-2" style={{ fontSize: "11px" }}>
                  PHONE
                </div>
                <a
                  href={CONTACT.phoneHref}
                  className="body-text text-[#2563EB] hover:underline"
                  style={{ fontSize: "17px" }}
                >
                  {CONTACT.phone}
                </a>
              </div>
              <div className="ct-line">
                <div className="eyebrow text-slate-400 mb-2" style={{ fontSize: "11px" }}>
                  EMAIL
                </div>
                <a
                  href={CONTACT.emailHref}
                  className="body-text text-[#2563EB] hover:underline"
                  style={{ fontSize: "17px" }}
                >
                  {CONTACT.email}
                </a>
              </div>
              <div className="ct-line">
                <div className="eyebrow text-slate-400 mb-2" style={{ fontSize: "11px" }}>
                  COMPANY
                </div>
                <p className="body-text text-[#0f172a]" style={{ fontSize: "15px" }}>
                  {COMPANY.name}
                </p>
              </div>
            </div>
            <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col gap-3">
              <Link href="/products" className="eyebrow text-slate-500 hover:text-[#2563EB] transition-colors">
                EXPLORE OUR PRODUCTS →
              </Link>
              <Link href="/solutions" className="eyebrow text-slate-500 hover:text-[#2563EB] transition-colors">
                INDUSTRY SOLUTIONS →
              </Link>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:w-[60%]">
            <div className="ct-line border border-slate-200 p-8 md:p-12 bg-[#f8fafc]">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
