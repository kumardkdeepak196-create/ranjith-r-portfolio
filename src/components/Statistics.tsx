"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import type { HeroStat } from "@/data/portfolio";

interface StatCounterProps {
  stat: HeroStat;
}

function StatCounter({ stat }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayVal, setDisplayVal] = useState(0);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  useEffect(() => {
    if (prefersReduced || !inView) return;

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayVal(Math.round(eased * stat.numericValue));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, stat.numericValue]);

  const activeNumber = prefersReduced ? stat.numericValue : displayVal;
  const formattedNumber = stat.prefixZero
    ? String(activeNumber).padStart(2, "0")
    : String(activeNumber);

  return (
    <div
      ref={ref}
      className="relative rounded-2xl border border-[#E1E5DF] bg-white p-4 sm:p-5 transition-all duration-300 hover:border-[#B9D2C0] hover:shadow-[0_8px_24px_rgba(18,61,50,0.06)]"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-heading text-[28px] sm:text-[32px] font-bold tracking-tight tabular-nums text-[#123D32]">
          {formattedNumber}
          {stat.suffix ? (
            <span className="text-[#B89B68]">{stat.suffix}</span>
          ) : null}
        </p>

        {stat.tooltip ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setTooltipOpen((prev) => !prev)}
              onMouseEnter={() => setTooltipOpen(true)}
              onMouseLeave={() => setTooltipOpen(false)}
              onFocus={() => setTooltipOpen(true)}
              onBlur={() => setTooltipOpen(false)}
              aria-label={`Details for ${stat.label}`}
              aria-expanded={tooltipOpen}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EFE9] text-[#123D32] transition-colors hover:bg-[#123D32] hover:text-white cursor-pointer"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
            {tooltipOpen ? (
              <div
                role="tooltip"
                className="absolute right-0 bottom-full mb-2 z-20 w-64 rounded-xl border border-[#E1E5DF] bg-[#0B2B23] p-3 text-[12px] leading-relaxed text-[#E8EFE9] shadow-xl"
              >
                {stat.tooltip}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <p className="mt-1.5 text-[13px] font-medium leading-snug text-[#626B65]">
        {stat.label}
      </p>
      {stat.tooltip ? (
        <p className="mt-2 text-[11.5px] leading-snug text-[#626B65]/90 border-t border-[#E1E5DF]/70 pt-2">
          Digiskilltech &amp; CADD Centre role
        </p>
      ) : null}
    </div>
  );
}

interface StatisticsProps {
  stats: HeroStat[];
}

export function Statistics({ stats }: StatisticsProps) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
      aria-label="Key career highlights"
    >
      {stats.map((stat) => (
        <StatCounter key={stat.id} stat={stat} />
      ))}
    </div>
  );
}
