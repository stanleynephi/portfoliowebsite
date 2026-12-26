"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"

export default function HeroSection() {
  const imagePlaceholderRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const [imageStyle, setImageStyle] = useState<CSSProperties | null>(null)
  const [heroTextOpacity, setHeroTextOpacity] = useState(1)

  useEffect(() => {
    const placeholder = imagePlaceholderRef.current
    const target = document.getElementById("profile-image-target")
    if (!placeholder || !(target instanceof HTMLElement)) return

    let animationFrame = 0
    let currentProgress = 0
    let targetProgress = 0
    const sourceDocumentTop =
      placeholder.getBoundingClientRect().top + window.scrollY
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const animateImage = () => {
      animationFrame = 0
      currentProgress = prefersReducedMotion
        ? targetProgress
        : currentProgress + (targetProgress - currentProgress) * 0.18

      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress
      }

      const source = placeholder.getBoundingClientRect()
      const destination = target.getBoundingClientRect()
      const progress = currentProgress
      const interpolate = (start: number, end: number) =>
        start + (end - start) * progress

      setImageStyle({
        top: Math.max(destination.top, source.top),
        left: interpolate(source.left, destination.left),
        width: interpolate(source.width, destination.width),
        height: interpolate(source.height, destination.height),
        borderRadius: `calc(${32 * (1 - progress)}px + ${50 * progress}%)`,
      })

      if (Math.abs(targetProgress - currentProgress) >= 0.001) {
        animationFrame = window.requestAnimationFrame(animateImage)
      }
    }

    const updateImagePosition = () => {
      const source = placeholder.getBoundingClientRect()
      const destination = target.getBoundingClientRect()
      const travelDistance = Math.max(sourceDocumentTop - destination.top, 1)
      targetProgress = Math.min(
        Math.max((sourceDocumentTop - source.top) / travelDistance, 0),
        1,
      )

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateImage)
      }
    }

    updateImagePosition()
    const viewport = window.visualViewport
    window.addEventListener("scroll", updateImagePosition, { passive: true })
    window.addEventListener("resize", updateImagePosition)
    viewport?.addEventListener("scroll", updateImagePosition, { passive: true })
    viewport?.addEventListener("resize", updateImagePosition)

    return () => {
      window.removeEventListener("scroll", updateImagePosition)
      window.removeEventListener("resize", updateImagePosition)
      viewport?.removeEventListener("scroll", updateImagePosition)
      viewport?.removeEventListener("resize", updateImagePosition)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  useEffect(() => {
    const heroText = heroTextRef.current
    if (!heroText) return

    let animationFrame = 0
    const updateTextOpacity = () => {
      if (animationFrame) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        const bounds = heroText.getBoundingClientRect()
        const opacity = bounds.height === 0 ? 0 : bounds.bottom / bounds.height
        setHeroTextOpacity(Math.min(Math.max(opacity, 0), 1))
      })
    }

    updateTextOpacity()
    window.addEventListener("scroll", updateTextOpacity, { passive: true })
    window.addEventListener("resize", updateTextOpacity)

    return () => {
      window.removeEventListener("scroll", updateTextOpacity)
      window.removeEventListener("resize", updateTextOpacity)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section
      className="mx-auto grid min-h-[620px] w-[calc(100%-32px)] max-w-[1400px] scroll-mt-30 items-center gap-10 pt-[150px] pb-24 sm:min-h-[720px] sm:w-[calc(100%-48px)] sm:pt-[190px] lg:min-h-[820px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-16"
      id="home"
    >
      <div
        ref={imagePlaceholderRef}
        className="relative mx-auto aspect-[4/5] w-full max-w-[430px] overflow-hidden rounded-[32px] bg-black/5 xl:max-w-[500px]"
      >
        <Image
          className={`object-cover ${imageStyle ? "opacity-0" : ""}`}
          src="/IMG_0548.JPG"
          alt="Nuley N. Stanle"
          fill
          sizes="(max-width: 1024px) 90vw, 430px"
          priority
        />
      </div>
      {imageStyle && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[60] overflow-hidden"
          style={imageStyle}
        >
          <Image
            className="object-cover"
            src="/IMG_0548.JPG"
            alt=""
            fill
            sizes="(max-width: 1024px) 90vw, 430px"
            priority
          />
        </div>
      )}
      <div
        ref={heroTextRef}
        className="flex min-w-0 flex-col items-start"
        style={{ opacity: heroTextOpacity }}
      >
        <p className="mb-5 max-w-full font-mono text-[13px] leading-relaxed font-bold tracking-[0.08em] uppercase">
          Hello, I&apos;m a developer and language tutor
        </p>
        <h1 className="m-0 max-w-[14ch] text-balance text-[clamp(2.75rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.06em]">
          Building thoughtful digital experiences.
        </h1>
        <p className="mt-7 mb-0 max-w-[42ch] text-base leading-relaxed text-[#00000]/65 sm:text-xl">
          I build modern, accessible websites with clean code and help learners
          build confidence in French.
        </p>
      </div>
    </section>
  )
}
