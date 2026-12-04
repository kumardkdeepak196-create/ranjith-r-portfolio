"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, ExternalLink, Globe, Lock } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioData, type WebsiteProject } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { EDITORIAL_EASE } from "@/lib/motion";

interface ProjectCardProps {
  project: WebsiteProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const initials = project.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <RevealAnimation delay={index * 0.08} y={24} className="h-full">
      <article className="group h-full rounded-[24px] border border-[#E1E5DF] bg-white p-5 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#B9D2C0] hover:shadow-[0_22px_48px_rgba(18,61,50,0.09)]">
        {/* Browser + Mobile Mockup Showcase */}
        <div className="space-y-6">
          <div
            className="relative overflow-hidden rounded-[18px] border border-[#E1E5DF] p-5 sm:p-6 transition-colors duration-300"
            style={{ backgroundColor: project.palette.bg }}
          >
            {/* Subtle decorative dot matrix */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-45"
            />

            {/* Zooming Frame Container (scale 1 -> 1.05 on hover) */}
            <div className="relative flex items-end gap-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.05]">
              {/* Desktop Browser Mockup */}
              <div className="flex-1 overflow-hidden rounded-xl border border-[#1B211E]/10 bg-white shadow-[0_12px_30px_rgba(18,61,50,0.09)]">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-[#E1E5DF] bg-[#F7F6F2] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9DED8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9DED8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9DED8]" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E1E5DF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#626B65]">
                    <Lock className="h-2.5 w-2.5 shrink-0 text-[#123D32]" />
                    <span className="truncate">{project.displayUrl}</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B89B68]">
                    {project.number}
                  </span>
                </div>

                {/* Refined Branded Editorial Placeholder Body */}
                <div className="aspect-[16/9] p-5 sm:p-6 flex flex-col justify-between bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: project.palette.chip,
                        color: project.palette.accent,
                      }}
                    >
                      <Globe className="h-3 w-3" />
                      {project.region}
                    </span>
                    <span className="text-[11px] font-medium text-[#626B65]">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl font-heading text-[16px] sm:text-[18px] font-bold text-white shadow-xs"
                      style={{ backgroundColor: project.palette.accent }}
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-[18px] sm:text-[21px] font-bold tracking-tight text-[#1B211E]">
                        {project.name}
                      </p>
                      <p className="truncate text-[12px] text-[#626B65]">
                        {project.displayUrl}
                      </p>
                    </div>
                  </div>

                  {/* Minimal structural bars (purely visual placeholder) */}
                  <div className="grid grid-cols-3 gap-2 pt-1" aria-hidden="true">
                    <div className="h-2 rounded-full bg-[#F7F6F2]" />
                    <div className="h-2 rounded-full bg-[#E8EFE9]" />
                    <div className="h-2 rounded-full bg-[#F7F6F2]" />
                  </div>
                </div>
              </div>

              {/* Optional Compact Mobile Preview Frame (Desktop/Tablet visual balance) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex w-[84px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#1B211E]/12 bg-white shadow-[0_10px_24px_rgba(18,61,50,0.1)]"
              >
                <div className="flex items-center justify-center border-b border-[#E1E5DF] bg-[#F7F6F2] py-1.5">
                  <span className="h-1 w-6 rounded-full bg-[#D2D8D1]" />
                </div>
                <div className="p-2.5 space-y-2">
                  <div
                    className="h-7 w-7 rounded-lg flex items-center justify-center font-heading text-[10px] font-bold text-white"
                    style={{ backgroundColor: project.palette.accent }}
                  >
                    {initials}
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-full rounded-full bg-[#1B211E]/15" />
                    <div className="h-1.5 w-3/4 rounded-full bg-[#1B211E]/10" />
                  </div>
                  <div
                    className="h-8 w-full rounded-md"
                    style={{ backgroundColor: project.palette.chip }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card Text Metadata */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8EFE9] px-3 py-1 text-[11.5px] font-semibold text-[#123D32]">
                {project.category} · {project.region}
              </span>
              <span className="text-[12px] font-medium text-[#626B65]">
                Project {project.number}
              </span>
            </div>

            <h3 className="font-heading text-[22px] sm:text-[24px] font-bold tracking-tight text-[#1B211E] transition-colors duration-200 group-hover:text-[#123D32]">
              {project.name}
            </h3>

            <p className="text-support-fluid text-[#626B65]">
              {project.verifiedSummary}
            </p>
          </div>
        </div>

        {/* Actions + Expandable Verified Info */}
        <div className="space-y-3 pt-4 border-t border-[#E1E5DF]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} website in a new tab`}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-[#123D32] px-5 py-2.5 font-heading text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-[#0B2B23] hover:shadow-sm"
            >
              <span>View Website</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              aria-expanded={detailsOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E5DF] bg-[#F7F6F2] px-3.5 py-2 text-[12.5px] font-medium text-[#1B211E] transition-colors hover:border-[#123D32] hover:text-[#123D32] cursor-pointer"
            >
              <span>Project Info</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  detailsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {detailsOpen ? (
              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <div className="mt-2 rounded-xl border border-[#E1E5DF] bg-[#F7F6F2] p-4 space-y-2 text-[13px] text-[#626B65]">
                  <p>
                    <strong className="font-semibold text-[#1B211E]">
                      Domain:
                    </strong>{" "}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#123D32] underline decoration-[#B9D2C0] underline-offset-4 hover:decoration-[#123D32]"
                    >
                      {project.displayUrl}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1B211E]">
                      Source:
                    </strong>{" "}
                    {project.context}
                  </p>
                  <p>
                    <strong className="font-semibold text-[#1B211E]">
                      Availability Note:
                    </strong>{" "}
                    {project.availabilityNote}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </article>
    </RevealAnimation>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-[#E1E5DF] bg-[#F7F6F2] py-16 sm:py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow={portfolioData.projects.eyebrow}
          heading={portfolioData.projects.heading}
          description={portfolioData.projects.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {portfolioData.projects.items.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
