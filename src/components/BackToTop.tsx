"use client";

import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  variant?: "footer" | "floating";
}

export function BackToTop({ variant = "footer" }: BackToTopProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 hidden md:inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E1E5DF] bg-white/95 text-[#123D32] shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#123D32] hover:bg-[#123D32] hover:text-white cursor-pointer"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="group inline-flex items-center gap-2 rounded-full border border-[#E1E5DF] bg-white px-4 py-2 text-[13px] font-medium text-[#1B211E] transition-all duration-300 hover:border-[#123D32] hover:bg-[#123D32] hover:text-white cursor-pointer"
    >
      <span>Back to Top</span>
      <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
