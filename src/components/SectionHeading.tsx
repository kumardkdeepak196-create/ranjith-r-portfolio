"use client";

import { MaskedLineReveal, RevealAnimation } from "@/components/RevealAnimation";

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "split";
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  dark = false,
  align = "split",
}: SectionHeadingProps) {
  const eyebrowColor = dark ? "text-[#B89B68]" : "text-[#123D32]";
  const dotColor = dark ? "bg-[#B89B68]" : "bg-[#B89B68]";
  const headingColor = dark ? "text-white" : "text-[#1B211E]";
  const descColor = dark ? "text-[#B9D2C0]" : "text-[#626B65]";

  if (align === "left") {
    return (
      <div className="max-w-3xl space-y-4">
        <RevealAnimation y={14}>
          <div className={`inline-flex items-center gap-2.5 text-eyebrow-fluid font-semibold uppercase ${eyebrowColor}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        </RevealAnimation>
        <h2 className={`font-heading text-section-fluid font-semibold text-balance ${headingColor}`}>
          <MaskedLineReveal>{heading}</MaskedLineReveal>
        </h2>
        {description ? (
          <RevealAnimation delay={0.12} y={16}>
            <p className={`text-body-fluid max-w-2xl text-pretty ${descColor}`}>
              {description}
            </p>
          </RevealAnimation>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
      <div className="max-w-2xl space-y-4">
        <RevealAnimation y={14}>
          <div className={`inline-flex items-center gap-2.5 text-eyebrow-fluid font-semibold uppercase ${eyebrowColor}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        </RevealAnimation>
        <h2 className={`font-heading text-section-fluid font-semibold text-balance ${headingColor}`}>
          <MaskedLineReveal>{heading}</MaskedLineReveal>
        </h2>
      </div>
      {description ? (
        <RevealAnimation delay={0.12} y={16} className="lg:max-w-md lg:pb-1">
          <p className={`text-support-fluid text-pretty ${descColor}`}>
            {description}
          </p>
        </RevealAnimation>
      ) : null}
    </div>
  );
}
