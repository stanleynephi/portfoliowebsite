"use client"

import { useEffect, useRef, useState } from "react"

export default function useTimelineReveal(itemCount: number) {
  const listRef = useRef<HTMLOListElement>(null)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(() => new Set())

  useEffect(() => {
    const list = listRef.current
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const items = Array.from(
      list.querySelectorAll<HTMLElement>("[data-experience-index]"),
    )
    let previousScrollY = window.scrollY
    let scrollDirection: "down" | "up" = "down"

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY !== previousScrollY) {
        scrollDirection = currentScrollY > previousScrollY ? "down" : "up"
        previousScrollY = currentScrollY
      }
    }

    window.addEventListener("scroll", updateScrollDirection, { passive: true })

    if (typeof IntersectionObserver === "undefined") {
      const revealFrame = window.requestAnimationFrame(() => {
        setVisibleItems(new Set(Array.from({ length: itemCount }, (_, i) => i)))
      })

      return () => {
        window.removeEventListener("scroll", updateScrollDirection)
        window.cancelAnimationFrame(revealFrame)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = new Set<number>()
        const leaving = new Set<number>()

        entries.forEach((entry) => {
          const index = Number(
            entry.target.getAttribute("data-experience-index"),
          )
          if (!Number.isInteger(index)) return

          if (entry.isIntersecting && scrollDirection === "down") {
            entering.add(index)
          } else if (!entry.isIntersecting && scrollDirection === "up") {
            leaving.add(index)
          }
        })

        if (entering.size === 0 && leaving.size === 0) return

        setVisibleItems((current) => {
          const next = new Set(current)
          entering.forEach((index) => next.add(index))
          leaving.forEach((index) => next.delete(index))
          return next
        })
      },
      { threshold: 0.15, rootMargin: "0px 0px -48px 0px" },
    )

    items.forEach((item) => observer.observe(item))

    return () => {
      window.removeEventListener("scroll", updateScrollDirection)
      observer.disconnect()
    }
  }, [itemCount])

  return { listRef, visibleItems }
}
