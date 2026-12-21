"use client";

export default function BackToTop({ className = "" }: { className?: string }) {
  const handleClick = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      Back to top <span aria-hidden="true">↑</span>
    </button>
  );
}
