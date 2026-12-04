"use client";

import { useState } from "react";
import { BarChart3, CheckCircle2, Layers, Search, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { portfolioData, type SkillGroup } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { EDITORIAL_EASE } from "@/lib/motion";

const skillIconMap = {
  search: Search,
  "bar-chart-3": BarChart3,
  layers: Layers,
  sparkles: Sparkles,
};

export function SkillsGrid() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const prefersReduced = useReducedMotion();

  const visibleGroups: SkillGroup[] =
    selectedId === "all"
      ? portfolioData.skills.groups
      : portfolioData.skills.groups.filter((g) => g.id === selectedId);

  return (
    <section
      id="skills"
      className="border-t border-[#E1E5DF] bg-[#F7F6F2] py-16 sm:py-20 md:py-[112px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-10 md:space-y-12">
        <SectionHeading
          eyebrow={portfolioData.skills.eyebrow}
          heading={portfolioData.skills.heading}
          description={portfolioData.skills.description}
        />

        {/* Category Filter Pills */}
        <RevealAnimation y={14}>
          <div
            role="tablist"
            aria-label="Filter core competencies by discipline"
            className="flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              onClick={() => setSelectedId("all")}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                selectedId === "all"
                  ? "bg-[#123D32] text-white shadow-xs"
                  : "border border-[#E1E5DF] bg-white text-[#626B65] hover:border-[#123D32] hover:text-[#123D32]"
              }`}
            >
              All Disciplines
            </button>
            {portfolioData.skills.groups.map((group) => {
              const active = selectedId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(group.id)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#123D32] text-white shadow-xs"
                      : "border border-[#E1E5DF] bg-white text-[#626B65] hover:border-[#123D32] hover:text-[#123D32]"
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>
        </RevealAnimation>

        {/* Categorized Competency Cards */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? "md:grid-cols-1 max-w-3xl" : "md:grid-cols-2"
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = skillIconMap[group.iconName];
            return (
              <motion.div
                key={group.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                className="rounded-[20px] border border-[#E1E5DF] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-[#B9D2C0]"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B89B68]">
                        {group.eyebrow}
                      </span>
                      <h3 className="font-heading text-card-fluid font-semibold text-[#1B211E]">
                        {group.title}
                      </h3>
                    </div>
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE9] text-[#123D32]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                  </div>
                  <p className="text-support-fluid text-[#626B65]">
                    {group.summary}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-[#E1E5DF]/75">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 rounded-xl bg-[#F7F6F2] px-3.5 py-2.5 text-[13.5px] font-medium text-[#1B211E] transition-colors duration-200 hover:bg-[#E8EFE9]/70"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#123D32]"
                        strokeWidth={1.8}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
