import { useId } from "react"
import SkillsCard, { type SkillsCardData } from "./skillscard"
import DeveloperTechnologyCarousel from "./developer-technology-carousel"

export type Skills = SkillsCardData

export const skills: Skills[] = [
  {
    title: "Language Tutoring",
    description: "Helping learners build confidence in French.",
    items: ["French (Fluent)", "English (Fluent)", "Beginner Lessons"],
  },
  {
    title: "Training & Facilitation",
    description:
      "Planning training from survey data and coaching teachers.",
    items: ["Training Planning", "Coaching", "Presentations"],
  },
  {
    title: "Digital & Office Tools",
    description: "Managing documents, reports and presentations.",
    items: ["Word", "Excel", "PowerPoint", "Outlook"],
  },
  {
    title: "AI-Assisted Development",
    description:
      "Using AI tools to plan, build, refine, and validate web experiences.",
    items: [
      "Prompting and task breakdown",
      "Iterative UI refinement",
      "AI-supported debugging and testing",
    ],
  },
]

export default function SkillsSection() {
  const headingId = useId()

  return (
    <section
      className="mx-auto w-[calc(100%-32px)] max-w-[1400px] py-16 sm:w-[calc(100%-48px)]"
      aria-labelledby={headingId}
      id="developer-skills"
    >
      <header className="mb-8">
        <p className="mb-3 font-mono text-[13px] font-bold tracking-[0.12em] uppercase">
          My developer toolkit
        </p>
        <h2
          className="m-0 text-3xl font-semibold tracking-[-0.04em]"
          id={headingId}
        >
          Developer Skills &amp; Technologies
        </h2>
        <p className="mt-4 mb-0 max-w-2xl text-base leading-7 text-[#171816]/70">
          My current tools and technologies for building and shipping web
          experiences.
        </p>
      </header>
      <DeveloperTechnologyCarousel />
      <div className="mt-12">
        <h3 className="mb-5 text-lg font-semibold text-[#171816]">
          Additional skills
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((skill, index) => (
            <SkillsCard key={`${skill.title}-${index}`} skills={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
