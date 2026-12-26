"use client"

export default function BackToTopButton() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <button
      aria-label="Back to top"
      className="inline-flex h-12 w-12 shrink-0 items-center justify-center self-end rounded-full bg-white text-xl font-semibold text-[#171816] shadow-[0_6px_18px_rgba(23,24,22,0.12)] transition-[color,background-color,transform] duration-200 hover:bg-[#f18a6f] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f18a6f] sm:self-auto"
      onClick={scrollToTop}
      type="button"
    >
      <span aria-hidden="true">&uarr;</span>
    </button>
  )
}
