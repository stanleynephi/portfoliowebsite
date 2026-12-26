"use client"

import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siTailwindcss,
  siWordpress,
  type SimpleIcon,
} from "simple-icons"
import { useEffect, useState } from "react"

type Technology = {
  name: string
  icon?: SimpleIcon
  monogram?: string
}

const technologies: Technology[] = [
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express.js", icon: siExpress },
  { name: "Next.js", icon: siNextdotjs },
  { name: "JavaScript", icon: siJavascript },
  { name: "WordPress", icon: siWordpress },
  { name: "HTML", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
]

function TechnologyCard({ name, icon, monogram }: Technology) {
  return (
    <li className="w-36 shrink-0 sm:w-40 lg:w-44 xl:w-48">
      <div className="flex h-40 flex-col items-center justify-center gap-4 rounded-2xl border border-black/10 bg-white/75 p-4 text-center shadow-sm lg:h-44 xl:h-48">
        {icon ? (
          <svg
            aria-hidden="true"
            className="h-12 w-30 lg:h-14 lg:w-14 xl:h-16 xl:w-30"
            fill={`#${icon.hex}`}
            viewBox="0 0 24 24"
          >
            <path d={icon.path} />
          </svg>
        ) : (
          <span
            aria-hidden="true"
            className="font-mono text-3xl font-bold text-[#68217a]"
          >
            {monogram}
          </span>
        )}
        <span className="text-sm font-semibold text-[#171816]">{name}</span>
      </div>
    </li>
  )
}

export default function DeveloperTechnologyCarousel() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    )
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionPreference.matches)
    }

    updateMotionPreference()
    motionPreference.addEventListener("change", updateMotionPreference)

    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference)
    }
  }, [])

  return (
    <div
      aria-label="Developer technologies"
      className="mx-auto max-w-[1200px]"
      role="region"
    >
      {prefersReducedMotion ? (
        <ul
          aria-label="Developer technologies"
          className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3 lg:grid-cols-4"
        >
          {technologies.map((technology) => (
            <TechnologyCard {...technology} key={technology.name} />
          ))}
        </ul>
      ) : (
        <div className="technology-marquee overflow-hidden">
          <div className="technology-marquee-track flex w-max">
            <ul
              aria-label="Developer technologies"
              className="m-0 flex w-max shrink-0 list-none gap-4 pr-4"
            >
              {technologies.map((technology) => (
                <TechnologyCard {...technology} key={technology.name} />
              ))}
            </ul>
            <ul
              aria-hidden="true"
              className="m-0 flex w-max shrink-0 list-none gap-4 pr-4"
            >
              {technologies.map((technology) => (
                <TechnologyCard {...technology} key={technology.name} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
