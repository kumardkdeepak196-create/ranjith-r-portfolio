"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/lib/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "expertise", "projects", "experience", "about", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id !== "contact") {
            setActiveId(id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F7F6F2]/88 backdrop-blur-md border-b border-[#E1E5DF] shadow-[0_1px_12px_rgba(18,61,50,0.04)]"
          : "bg-[#F7F6F2]/95 border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-12 lg:px-16 h-[76px] flex items-center justify-between gap-4">
        {/* Left Brand Wordmark + RR Monogram */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123D32]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#123D32] text-white font-heading text-[13px] font-bold tracking-wider transition-transform duration-300 group-hover:scale-105"
          >
            {portfolioData.person.monogram}
          </span>
          <span className="font-heading text-[20px] font-bold tracking-[-0.02em] text-[#1B211E] transition-colors duration-200 group-hover:text-[#123D32]">
            {portfolioData.person.brandMark}
          </span>
        </a>

        {/* Center Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {portfolioData.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-1.5 text-[14px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#123D32]"
                    : "text-[#626B65] hover:text-[#1B211E]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#123D32] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#123D32] px-5 py-2.5 font-heading text-[14px] font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#0B2B23] hover:shadow-md group"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E1E5DF] bg-white text-[#1B211E] transition-colors hover:border-[#123D32] hover:text-[#123D32] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="md:hidden border-t border-[#E1E5DF] bg-[#F7F6F2] px-5 pb-8 pt-4 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {portfolioData.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[16px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#E8EFE9] text-[#123D32]"
                        : "text-[#1B211E] hover:bg-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-[#123D32]" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#123D32] px-6 py-3.5 font-heading text-[15px] font-semibold text-white hover:bg-[#0B2B23]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
