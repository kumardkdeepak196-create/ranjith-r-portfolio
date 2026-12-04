"use client";

import { useRef, useState, type MouseEvent } from "react";
import { useCanHover } from "@/lib/useCanHover";
import {
  ArrowUpRight,
  Globe,
  Search,
  Share2,
  ShoppingBag,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { portfolioData, type ExpertiseItem } from "@/data/portfolio";
import { RevealAnimation } from "@/components/RevealAnimation";
import { SectionHeading } from "@/components/SectionHeading";

const iconMap = {
  search: Search,
  "trending-up": TrendingUp,
  "share-2": Share2,
  "shopping-bag": ShoppingBag,
  globe: Globe,
  workflow: Workflow,
};

interface ExpertiseCardProps {
  item: ExpertiseItem;
  index: number;
}

export function ExpertiseCard({ item, index }: ExpertiseCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();

  const Icon = iconMap[item.iconName];

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canHover || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    // Max 3-degree tilt on desktop
    const rotateY = (xPct - 0.5) * 6;
    const rotateX = (0.5 - yPct) * 6;
    setTilt({
      rotateX: Math.max(-3, Math.min(3, rotateX)),
      rotateY: Math.max(-3, Math.min(3, rotateY)),
      glowX: xPct * 100,
      glowY: yPct * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <RevealAnimation delay={index * 0.06} y={24} className="h-full">
      <article
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canHover && !prefersReduced
            ? {
                transform: `perspective(960px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
                  isHovered ? "-5px" : "0px"
                })`,
              }
            : undefined
        }
        className="group relative h-full overflow-hidden rounded-[20px] border border-[#E1E5DF] bg-white p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#B9D2C0] hover:shadow-[0_18px_40px_rgba(18,61,50,0.08)]"
      >
        {/* Restrained cursor spotlight highlight */}
        {canHover && !prefersReduced ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(380px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(185, 210, 192, 0.16), transparent 60%)`,
            }}
          />
        ) : null}

        <div className="relative space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E1E5DF] bg-[#E8EFE9]/75 text-[#123D32] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#123D32] group-hover:text-white group-hover:border-[#123D32]">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </div>

            <div className="flex items-center gap-2">
              <span className="font-heading text-[12px] font-semibold tracking-wider text-[#B89B68]">
                {item.number}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E1E5DF] text-[#626B65] transition-all duration-300 group-hover:border-[#123D32] group-hover:bg-[#123D32] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <h3 className="font-heading text-card-fluid font-semibold text-[#1B211E] transition-colors duration-200 group-hover:text-[#123D32]">
              {item.title}
            </h3>
            <p className="text-support-fluid text-[#626B65] text-pretty">
              {item.description}
            </p>
          </div>
        </div>

        <div className="relative flex flex-wrap gap-2 pt-2 border-t border-[#E1E5DF]/70">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E1E5DF] bg-[#F7F6F2] px-3 py-1 text-[12px] font-medium text-[#1B211E] transition-colors duration-200 group-hover:border-[#B9D2C0] group-hover:bg-[#E8EFE9]/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </RevealAnimation>
  );
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="border-t border-[#E1E5DF] bg-white py-16 sm:py-20 md:py-[112px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 space-y-12 md:space-y-14">
        <SectionHeading
          eyebrow={portfolioData.expertise.eyebrow}
          heading={portfolioData.expertise.heading}
          description={portfolioData.expertise.description}
        />

        {/* 12-col responsive bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.expertise.items.map((item, idx) => (
            <ExpertiseCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
