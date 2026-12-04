"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, ChevronDown, MapPin, TrendingUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioData, type ExperienceItem } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { EDITORIAL_EASE } from "@/lib/motion";

interface ExperienceCardItemProps {
  item: ExperienceItem;
  index: number;
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}

function ExperienceCardItem({
  item,
  index,
  isActive,
  isExpanded,
  onToggle,
}: ExperienceCardItemProps) {
  const prefersReduced = useReducedMotion();

  return (
    <RevealAnimation delay={index * 0.06} y={20}>
      <div
        data-exp-id={item.id}
        className="relative pl-8 sm:pl-12"
      >
        {/* Timeline Node */}
        <span
          aria-hidden="true"
          className={`absolute left-[5px] sm:left-[9px] top-7 z-10 h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
            isActive
              ? "scale-125 border-[#123D32] bg-[#123D32] shadow-[0_0_0_5px_rgba(185,210,192,0.45)]"
              : "border-[#123D32] bg-[#F7F6F2]"
          }`}
        />

        <article
          className={`rounded-[22px] border p-6 sm:p-8 transition-all duration-300 ${
            isActive
              ? "border-[#123D32]/35 bg-white shadow-[0_14px_36px_rgba(18,61,50,0.07)]"
              : "border-[#E1E5DF] bg-white hover:border-[#B9D2C0]"
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#E8EFE9] px-3.5 py-1 font-heading text-[12px] font-semibold text-[#123D32]">
                  {item.period}
                </span>
                {item.durationNote ? (
                  <span className="text-[12px] font-medium text-[#626B65]">
                    {item.durationNote}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1 text-[12.5px] text-[#626B65]">
                  <MapPin className="h-3.5 w-3.5 text-[#B89B68]" />
                  {item.location}
                </span>
              </div>

              <h3 className="font-heading text-[21px] sm:text-[24px] font-bold tracking-tight text-[#1B211E]">
                {item.company}
              </h3>

              <div className="flex items-center gap-2 text-[15px] font-medium text-[#123D32]">
                <Briefcase className="h-4 w-4 shrink-0" />
                <span>{item.role}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-expanded={isExpanded}
              className="inline-flex self-start items-center gap-1.5 rounded-full border border-[#E1E5DF] bg-[#F7F6F2] px-4 py-2 text-[13px] font-medium text-[#1B211E] transition-colors hover:border-[#123D32] hover:text-[#123D32] cursor-pointer"
            >
              <span>{isExpanded ? "Hide Details" : "View Responsibilities"}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {item.projects && item.projects.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[#626B65] mr-1">
                Projects:
              </span>
              {item.projects.map((proj) => (
                <span
                  key={proj}
                  className="rounded-full border border-[#E1E5DF] bg-[#F7F6F2] px-3 py-1 text-[12px] font-medium text-[#1B211E]"
                >
                  {proj}
                </span>
              ))}
            </div>
          ) : null}

          {item.highlightMetric ? (
            <div className="mt-5 rounded-2xl border border-[#B9D2C0] bg-[#E8EFE9]/65 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="inline-flex items-center gap-3 shrink-0">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#123D32] text-white">
                  <TrendingUp className="h-5 w-5 text-[#B89B68]" />
                </span>
                <span className="font-heading text-[28px] font-bold tracking-tight text-[#123D32]">
                  {item.highlightMetric.value}
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="font-heading text-[14px] font-bold text-[#1B211E]">
                  {item.highlightMetric.label}
                </p>
                <p className="text-[13px] text-[#626B65]">
                  {item.highlightMetric.detail}
                </p>
              </div>
            </div>
          ) : null}

          <AnimatePresence initial={false}>
            {isExpanded ? (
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
                transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <ul className="mt-5 space-y-2.5 border-t border-[#E1E5DF] pt-5">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-3 text-support-fluid text-[#626B65]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B89B68]"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </article>
      </div>
    </RevealAnimation>
  );
}

export function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [activeId, setActiveId] = useState<string>(
    portfolioData.experience.items[0].id
  );
  // Keep all responsibilities open by default so essential content is immediately accessible without requiring interaction
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(portfolioData.experience.items.map((item) => [item.id, true]))
  );

  useEffect(() => {
    if (prefersReduced || !timelineRef.current || !progressLineRef.current) {
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = "scaleY(1)";
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;
    const nodes = container.querySelectorAll<HTMLElement>("[data-exp-id]");
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute("data-exp-id");
          if (id) setActiveId(id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.2, 0.5] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-t border-[#E1E5DF] bg-[#F7F6F2] py-16 sm:py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow={portfolioData.experience.eyebrow}
          heading={portfolioData.experience.heading}
          description={portfolioData.experience.description}
        />

        <div ref={timelineRef} className="relative space-y-7">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-7 bottom-7 w-[2px] bg-[#E1E5DF]"
          />
          {/* Animated ScrollTrigger progress track */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-7 bottom-7 w-[2px] origin-top bg-gradient-to-b from-[#123D32] to-[#B89B68]"
          />

          {portfolioData.experience.items.map((item, idx) => (
            <ExperienceCardItem
              key={item.id}
              item={item}
              index={idx}
              isActive={activeId === item.id}
              isExpanded={Boolean(expandedIds[item.id])}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
