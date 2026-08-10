"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const WORDMARK = "FUJIFENIX";

interface LogoProps {
  href?: string;
  animate?: boolean;
}

export default function Logo({ href = "/", animate = true }: LogoProps) {
  const [chars, setChars] = useState(animate ? 0 : WORDMARK.length);

  useEffect(() => {
    if (!animate) return;
    let count = 0;
    let increasing = true;
    let hold = 90;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (increasing) {
        count += 1;
        setChars(count);
        if (count >= WORDMARK.length) {
          increasing = false;
          hold = 1400;
        } else {
          hold = 90;
        }
      } else {
        count -= 1;
        setChars(count);
        if (count <= 0) {
          increasing = true;
          hold = 500;
        } else {
          hold = 70;
        }
      }
      timer = setTimeout(step, hold);
    };

    timer = setTimeout(step, 90);
    return () => clearTimeout(timer);
  }, [animate]);

  return (
    <Link href={href} className="flex items-center group" aria-label="Fuji Fenix Elevator home">
      <div className="flex flex-col">
        <div
          className="text-[#2563EB] font-black tracking-[0.08em] text-sm leading-none whitespace-nowrap"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {WORDMARK.slice(0, chars)}
          <span className="animate-pulse">|</span>
        </div>
        <div className="eyebrow text-slate-400 text-[9px] mt-1">ELEVATOR</div>
      </div>
    </Link>
  );
}
