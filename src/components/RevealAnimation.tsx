"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE, MOTION_DURATIONS, VIEWPORT_CONFIG } from "@/lib/motion";

interface RevealAnimationProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

export function RevealAnimation({
  children,
  delay = 0,
  y = 24,
  duration = MOTION_DURATIONS.card,
  className = "",
  immediate = false,
}: RevealAnimationProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedLineReveal({
  children,
  delay = 0,
  duration = MOTION_DURATIONS.hero,
  className = "",
  immediate = false,
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "105%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: VIEWPORT_CONFIG,
            })}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
