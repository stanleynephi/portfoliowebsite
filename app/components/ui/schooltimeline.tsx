"use client"

import { useId } from "react"
import ExperienceCard, { type ExperienceCardData } from "./schoolexperiencecard"
import useTimelineReveal from "./use-timeline-reveal"

export type SchoolExperience = ExperienceCardData

const ORANGE = "#d8431f"
const DARK = "#3d3d3d"
const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore"

const schoolexperience: SchoolExperience[] = [
  {
    nameofschool: "Brigham Young University–Idaho",
    period: "Expected 2027",
    program: "Bachelor of Software Development",
    description:
      "Experience building dynamic, data-driven applications and modern websites using current development technologies.",
  },
  {
    nameofschool: "Brigham Young University–Idaho",
    period: "December 2024",
    program: "Certificate in Web and Computer Programming",
    description: "Certificate earned in web and computer programming.",
    color: DARK,
  },
  {
    nameofschool: "BYU-Pathway Worldwide",
    period: "2023",
    program: "Pathway Connect Certificate",
    description:
      "Developed leadership, communication, teamwork and digital productivity skills.",
  },
]

export interface SchoolExperienceProps {
  title?: string
  experiences?: SchoolExperience[]
  skills?: string[]
}

export default function SchoolExperiences({
  title = "My School Experience",
  experiences = schoolexperience,
  skills = [],
}: SchoolExperienceProps) {
  const timelineItems = experiences
  const experienceCount = timelineItems.length
  const headingId = useId()
  const { listRef: experienceListRef, visibleItems: visibleExperiences } =
    useTimelineReveal(experienceCount)

  return (
    <section className="overflow-x-clip bg-[#dcdcdc] px-6 py-10 font-sans text-[#222]">
      <h2
        className="mb-10 text-center text-[1.6rem] font-normal"
        id={headingId}
      >
        {title}
      </h2>
      {skills.length > 0 && (
        <div className="mx-auto mb-10 max-w-[760px]">
          <p className="mb-3 text-center font-mono text-xs font-bold tracking-[0.12em] uppercase">
            Skills
          </p>
          <ul
            className="m-0 flex list-none flex-wrap justify-center gap-2 p-0"
            aria-label={`${title} skills`}
          >
            {skills.map((skill, index) => (
              <li
                className="rounded-full border border-black/10 bg-white/60 px-3.5 py-1.5 text-sm font-medium"
                key={`${skill}-${index}`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
      <ol
        ref={experienceListRef}
        className="mx-auto my-0 max-w-[1200px] list-none p-0"
        aria-labelledby={headingId}
      >
        {timelineItems.map((item, index) => {
          const isVisible = visibleExperiences.has(index)
          const isLeftCard = index % 2 === 0
          const slideDirection = isLeftCard
            ? "translate-x-16 opacity-0 md:-translate-x-16"
            : "translate-x-16 opacity-0"
          const cardColumn = isLeftCard ? "md:col-start-1" : "md:col-start-3"

          return (
            <li
              className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 pb-6 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)]"
              key={`${item.nameofschool}-${item.program}`}
              data-experience-index={index}
            >
              <div
                className="relative col-start-1 row-start-1 md:col-start-2"
                aria-hidden="true"
              >
                {index < timelineItems.length - 1 && (
                  <span className="absolute top-3 bottom-[-24px] left-1/2 border-l-2 border-dotted border-[#888]" />
                )}
                <span
                  className="absolute top-2 left-1/2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-[#f2f2f2] shadow-[0_0_0_1px_#c4c4c4]"
                  style={{ backgroundColor: item.color ?? ORANGE }}
                />
              </div>
              <div
                className={`col-start-2 row-start-1 transition-[opacity,translate] duration-1000 ease-out motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:transition-none ${cardColumn} ${isVisible ? "translate-x-0 opacity-100" : slideDirection}`}
                style={{
                  transitionDelay: !isVisible
                    ? "0ms"
                    : `${Math.min(index * 100, 400)}ms`,
                }}
              >
                <ExperienceCard experience={item} />
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
