"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const navigationItems = [
  { label: "Home", href: "#home", icon: "home" },
  { label: "About", href: "#about", icon: "about" },
  { label: "Contact", href: "#contact", icon: "contact" },
] as const

type NavigationHref = (typeof navigationItems)[number]["href"]

const talkButtonClassName =
  "flex min-h-[52px] items-center justify-center rounded-xl bg-[#171816] px-5 text-sm font-bold text-[#f7f7f4] no-underline transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(23,24,22,0.16)]"

function useActiveSection() {
  const [activeHref, setActiveHref] = useState<NavigationHref>("#home")

  useEffect(() => {
    let animationFrame = 0

    const updateActiveSection = () => {
      animationFrame = 0
      let currentHref: NavigationHref = "#home"
      const activationPoint = window.innerHeight * 0.35

      for (const item of navigationItems) {
        const section = document.getElementById(item.href.slice(1))
        if (section && section.getBoundingClientRect().top <= activationPoint) {
          currentHref = item.href
        }
      }

      setActiveHref(currentHref)
    }

    const scheduleUpdate = () => {
      if (animationFrame) return
      animationFrame = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)

    return () => {
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return activeHref
}

function NavigationIcon({
  name,
}: {
  name: (typeof navigationItems)[number]["icon"]
}) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {name === "home" && (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5.5 9v12h13V9M9.5 21v-6h5v6" />
        </>
      )}
      {name === "about" && (
        <>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
        </>
      )}
      {name === "contact" && (
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5a7.5 7.5 0 1 1 17-3Z" />
      )}
    </svg>
  )
}

export default function Navigation() {
  const activeHref = useActiveSection()

  return (
    <div className="flex h-full w-full items-center justify-between">
      <Link
        className="flex items-center text-[17px] font-bold text-[#171816] no-underline"
        href="#home"
        aria-label="Go to home"
      >
        <span
          id="profile-image-target"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171816] font-mono text-[15px] text-[#f7f7f4]"
          aria-hidden="true"
        >
          N
        </span>
      </Link>
      <nav
        className="hidden items-center gap-7 md:flex"
        aria-label="Primary navigation"
      >
        <div className="flex items-center gap-1">
          {navigationItems.map((item) => (
            <Link
              aria-current={activeHref === item.href ? "location" : undefined}
              className={`rounded-[10px] px-3.5 py-3 text-sm font-semibold no-underline transition-colors ${
                activeHref === item.href
                  ? "bg-black/5 text-[#171816]"
                  : "text-[#171816]/68 hover:bg-black/5 hover:text-[#171816]"
              }`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
        </div>
        {process.env.NEXT_PUBLIC_WHATSAPP_URL ? (
          <a
            className={talkButtonClassName}
            href={process.env.NEXT_PUBLIC_WHATSAPP_URL}
            rel="noreferrer"
            target="_blank"
          >
            Let&apos;s talk
          </a>
        ) : (
          <Link className={talkButtonClassName} href="#contact">
            Let&apos;s talk
          </Link>
        )}
      </nav>
    </div>
  )
}

export function MobileNavigation() {
  const activeHref = useActiveSection()

  return (
    <nav
      className="fixed inset-x-3 bottom-4 z-[70] rounded-[24px] border border-white/70 bg-[#f7f7f4]/90 p-1.5 shadow-[0_12px_36px_rgba(23,24,22,0.18)] backdrop-blur-2xl md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-3 gap-1">
        {navigationItems.map((item) => (
          <Link
            aria-current={activeHref === item.href ? "location" : undefined}
            className={`flex min-h-13 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold no-underline transition-[color,transform] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171816] ${
              activeHref === item.href
              ? "relative z-10 -translate-y-6 text-[#171816]"
                : "text-[#171816]/70 hover:bg-black/5 hover:text-[#171816]"
            }`}
            href={item.href}
            key={item.label}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                activeHref === item.href
                  ? "bg-[#171816] text-[#f7f7f4] shadow-[0_8px_18px_rgba(23,24,22,0.2)]"
                  : ""
              }`}
            >
              <NavigationIcon name={item.icon} />
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
