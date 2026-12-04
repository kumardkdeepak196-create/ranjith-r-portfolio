"use client";

import { Building2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function BrandGrid() {
  return (
    <section
      id="brands"
      className="border-t border-[#E1E5DF] bg-white py-16 sm:py-20 md:py-[112px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12">
        <SectionHeading
          eyebrow={portfolioData.brands.eyebrow}
          heading={portfolioData.brands.heading}
          description={portfolioData.brands.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {portfolioData.brands.items.map((brand, idx) => (
            <RevealAnimation
              key={brand.name}
              delay={idx * 0.04}
              y={18}
              className="h-full"
            >
              <div className="group h-full rounded-[18px] border border-[#E1E5DF] bg-[#F7F6F2]/80 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9D2C0] hover:bg-white hover:shadow-[0_12px_28px_rgba(18,61,50,0.06)]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EFE9] text-[#123D32] transition-colors duration-200 group-hover:bg-[#123D32] group-hover:text-white">
                      <Building2 className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-[#626B65]">
                      {brand.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading text-[18px] font-bold tracking-tight text-[#1B211E] group-hover:text-[#123D32] transition-colors">
                      {brand.name}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-[#626B65]">
                      {brand.scope}
                    </p>
                  </div>
                </div>

                <p className="border-t border-[#E1E5DF]/80 pt-3 text-[11.5px] leading-snug text-[#626B65]">
                  Role context: {brand.employer}
                </p>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
