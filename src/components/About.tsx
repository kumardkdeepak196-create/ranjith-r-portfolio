"use client";

import Image from "next/image";
import { Compass, Layers3 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="border-t border-[#E1E5DF] bg-white py-16 sm:py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Composition */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <RevealAnimation y={24}>
              <div className="group relative overflow-hidden rounded-[24px] border border-[#E1E5DF] bg-[#F7F6F2] p-3 shadow-[0_14px_38px_rgba(18,61,50,0.06)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={portfolioData.person.editorialWorkspaceImage}
                    alt="Warm minimalist editorial desk with linen notebook and natural daylight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B2B23]/70 via-transparent to-transparent"
                  />

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#0B2B23]/85 p-4 text-white backdrop-blur-md">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9D2C0]">
                        <Compass className="h-3.5 w-3.5 text-[#B89B68]" />
                        Engineering × Marketing
                      </span>
                      <Layers3 className="h-4 w-4 text-[#B89B68]" />
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-snug text-[#E8EFE9]">
                      B.E. Electronics &amp; Communication + PDDM foundation applied to measurable digital growth.
                    </p>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <SectionHeading
              eyebrow={portfolioData.about.eyebrow}
              heading={portfolioData.about.heading}
              align="left"
            />

            <div className="space-y-5">
              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <RevealAnimation key={idx} delay={idx * 0.07} y={16}>
                  <p className="text-body-fluid text-[#626B65] text-pretty max-w-[64ch]">
                    {paragraph}
                  </p>
                </RevealAnimation>
              ))}
            </div>

            <RevealAnimation delay={0.28} y={14}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E1E5DF]">
                <div className="rounded-2xl border border-[#E1E5DF] bg-[#F7F6F2] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B89B68]">
                    Cross-Regional Experience
                  </p>
                  <p className="mt-1 font-heading text-[16px] font-semibold text-[#1B211E]">
                    India, Australia &amp; US Stakeholders
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E1E5DF] bg-[#F7F6F2] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B89B68]">
                    Core Approach
                  </p>
                  <p className="mt-1 font-heading text-[16px] font-semibold text-[#1B211E]">
                    Analytical Rigor &amp; Audience Clarity
                  </p>
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
