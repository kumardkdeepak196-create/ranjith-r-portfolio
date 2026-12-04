"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { useReducedMotion } from "motion/react";
import { useCanHover } from "@/lib/useCanHover";

interface AnimatedButtonProps {
  children: ReactNode;
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  magnetic?: boolean;
  variant?: "primary" | "secondary" | "light" | "ghost";
  className?: string;
  ariaLabel?: string;
}

export function AnimatedButton({
  children,
  href,
  download,
  target,
  rel,
  type = "button",
  onClick,
  disabled = false,
  magnetic = false,
  variant = "primary",
  className = "",
  ariaLabel,
}: AnimatedButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canHover = useCanHover();
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!magnetic || !canHover || prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    // Max 6px restrained magnetic displacement
    setOffset({
      x: Math.max(-6, Math.min(6, relX * 6)),
      y: Math.max(-6, Math.min(6, relY * 6)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const variantClasses: Record<NonNullable<AnimatedButtonProps["variant"]>, string> = {
    primary:
      "bg-[#123D32] text-white hover:bg-[#0B2B23] shadow-sm hover:shadow-md border border-transparent",
    secondary:
      "bg-white text-[#1B211E] border border-[#E1E5DF] hover:border-[#123D32] hover:text-[#123D32] shadow-xs",
    light:
      "bg-white text-[#123D32] hover:bg-[#E8EFE9] border border-transparent shadow-sm",
    ghost:
      "bg-transparent text-[#1B211E] hover:bg-[#E8EFE9]/70 border border-transparent",
  };

  const baseClasses =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] md:text-[15px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] disabled:opacity-55 disabled:pointer-events-none select-none cursor-pointer";

  const style =
    magnetic && canHover && !prefersReduced
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : undefined;

  const combined = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={combined}
    >
      {children}
    </button>
  );
}
