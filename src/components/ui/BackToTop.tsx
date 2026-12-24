"use client";

import { FaArrowUp } from "./Icons";

export default function BackToTop({ className = "" }: { className?: string }) {
  const handleClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      <span>Back to top</span>
      <FaArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
