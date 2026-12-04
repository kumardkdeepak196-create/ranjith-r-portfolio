"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BarChart2,
  Globe2,
  Mail,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import { motion, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { AnimatedButton } from "@/components/AnimatedButton";
import { MaskedLineReveal, RevealAnimation } from "@/components/RevealAnimation";
import { Statistics } from "@/components/Statistics";
import { EDITORIAL_EASE, MOTION_DURATIONS } from "@/lib/motion";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced || !visualWrapRef.current || !parallaxRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(parallaxRef.current, {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: visualWrapRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, visualWrapRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const hasPortrait = Boolean(portfolioData.person.portraitUrl);

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-10 pb-16 sm:pt-14 sm:pb-20 md:pt-20 md:pb-28"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] editorial-grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 pt-2">
            <div className="space-y-6">
              <RevealAnimation immediate y={14} duration={0.55}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B9D2C0] bg-[#E8EFE9] px-4 py-1.5 text-eyebrow-fluid font-semibold uppercase text-[#123D32]">
                  <span
                    className="h-2 w-2 rounded-full bg-[#123D32]"
                    aria-hidden="true"
                  />
                  <span>{portfolioData.hero.eyebrow}</span>
                </div>
              </RevealAnimation>

              <h1 className="font-heading text-hero-fluid font-bold tracking-[-0.03em] text-[#1B211E]">
                <MaskedLineReveal immediate delay={0.08}>
                  {portfolioData.hero.headlineLine1}
                </MaskedLineReveal>
                <MaskedLineReveal
                  immediate
                  delay={0.16}
                  className="text-[#123D32]"
                >
                  {portfolioData.hero.headlineHighlight}
                </MaskedLineReveal>
              </h1>

              <RevealAnimation
                immediate
                delay={0.24}
                y={18}
                duration={MOTION_DURATIONS.hero}
              >
                <p className="text-body-fluid max-w-[60ch] text-[#626B65] text-pretty">
                  {portfolioData.hero.description}
                </p>
              </RevealAnimation>
            </div>

            {/* CTAs & Social Links */}
            <RevealAnimation immediate delay={0.32} y={16}>
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <AnimatedButton
                    href="#projects"
                    magnetic
                    variant="primary"
                    className="font-heading font-semibold"
                  >
                    <span>{portfolioData.hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </AnimatedButton>

                  <AnimatedButton
                    href={portfolioData.person.resumeUrl}
                    download={portfolioData.person.resumeFileName}
                    variant="secondary"
                    className="font-heading font-semibold"
                  >
                    <span>{portfolioData.hero.secondaryCta}</span>
                    <ArrowDownToLine className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </AnimatedButton>
                </div>

                {/* Subtle Professional Links */}
                <div className="flex flex-wrap items-center gap-5 pt-2 text-[14px] text-[#626B65]">
                  <a
                    href={portfolioData.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-[#1B211E] transition-colors hover:text-[#123D32]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#123D32]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                  <span className="h-3.5 w-px bg-[#E1E5DF]" aria-hidden="true" />
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="inline-flex items-center gap-2 font-medium text-[#1B211E] transition-colors hover:text-[#123D32]"
                  >
                    <Mail className="h-4 w-4 text-[#123D32]" />
                    <span>{portfolioData.contact.email}</span>
                  </a>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* Right Column: Editorial Workspace Visual + 3 Stats Cards */}
          <div ref={visualWrapRef} className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 1.04 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="relative overflow-hidden rounded-[22px] border border-[#E1E5DF] bg-white p-3 shadow-[0_18px_48px_rgba(18,61,50,0.08)]"
            >
              <div
                ref={parallaxRef}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E8EFE9]"
              >
                <Image
                  src={
                    hasPortrait
                      ? portfolioData.person.portraitUrl
                      : portfolioData.person.editorialWorkspaceImage
                  }
                  alt={
                    hasPortrait
                      ? "Portrait of Ranjith R, Digital Marketing & Growth Specialist"
                      : "Minimalist editorial strategy workspace with notebook and natural window light"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2B23]/75 via-[#0B2B23]/15 to-transparent"
                />

                {/* Editorial Strategy Overlay Badge (verified credentials only) */}
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-[#0B2B23]/85 p-4 text-white backdrop-blur-md">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9D2C0]">
                      <BarChart2 className="h-3.5 w-3.5 text-[#B89B68]" />
                      <span>Strategy &amp; Growth Focus</span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E8EFE9]">
                      <Globe2 className="h-3 w-3 text-[#B89B68]" />
                      IN · AU · US
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-[15px] font-semibold leading-snug text-white">
                    SEO, Google &amp; Meta Ads, E-Commerce &amp; WordPress Builds
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Three Statistics Cards */}
            <RevealAnimation immediate delay={0.36} y={20}>
              <Statistics stats={portfolioData.hero.stats} />
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
