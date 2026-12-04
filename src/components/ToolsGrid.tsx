"use client";

import { portfolioData } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

export function ToolsGrid() {
  const allTools = portfolioData.tools.categories.flatMap((c) => c.tools);

  return (
    <section
      id="tools"
      className="border-t border-[#E1E5DF] bg-white py-16 sm:py-20 md:py-[112px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12">
        <SectionHeading
          eyebrow={portfolioData.tools.eyebrow}
          heading={portfolioData.tools.heading}
          description={portfolioData.tools.description}
        />

        {/* Optional Subtle Marquee Strip (pauses on hover, disabled under reduced-motion) */}
        <RevealAnimation y={16}>
          <div
            aria-label="Platforms quick overview"
            className="marquee-wrapper relative overflow-hidden rounded-2xl border border-[#E1E5DF] bg-[#F7F6F2] py-3.5"
          >
            <div className="animate-marquee items-center gap-3 px-3">
              {[...allTools, ...allTools].map((tool, index) => (
                <div
                  key={`${tool.name}-${index}`}
                  aria-hidden={index >= allTools.length}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#E1E5DF] bg-white px-4 py-1.5 text-[13px] font-medium text-[#1B211E]"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E8EFE9] font-heading text-[10px] font-bold text-[#123D32]">
                    {tool.monogram}
                  </span>
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealAnimation>

        {/* Categorized Platform Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.tools.categories.map((category, idx) => (
            <RevealAnimation
              key={category.id}
              delay={idx * 0.05}
              y={22}
              className="h-full"
            >
              <div className="h-full rounded-[20px] border border-[#E1E5DF] bg-[#F7F6F2]/75 p-6 flex flex-col gap-5 transition-colors duration-300 hover:border-[#B9D2C0] hover:bg-white">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[18px] font-semibold text-[#1B211E]">
                      {category.title}
                    </h3>
                    <span className="rounded-full bg-[#E8EFE9] px-2.5 py-0.5 text-[11px] font-semibold text-[#123D32]">
                      {category.tools.length} tools
                    </span>
                  </div>
                  <p className="text-[13px] text-[#626B65]">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {category.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="group flex items-center gap-3.5 rounded-xl border border-[#E1E5DF] bg-white p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B9D2C0] hover:shadow-xs"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E1E5DF] bg-[#F7F6F2] font-heading text-[12px] font-bold tracking-tight text-[#123D32] transition-colors duration-200 group-hover:border-[#123D32] group-hover:bg-[#123D32] group-hover:text-white"
                      >
                        {tool.monogram}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#1B211E]">
                          {tool.name}
                        </p>
                        <p className="truncate text-[12px] text-[#626B65]">
                          {tool.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
