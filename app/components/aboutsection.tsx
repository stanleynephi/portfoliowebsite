import WorkExperience, { type Experience } from "./ui/worktimeline"
import SchoolExperiences, { type SchoolExperience } from "./ui/schooltimeline"
import OtherExperienceTimeline, {
  type OtherExperience,
} from "./ui/otherexperiencetimeline"
import SkillsSection from "./ui/skills"

export interface AboutSectionProps {
  skills?: string[]
  education?: SchoolExperience[]
  educationSkills?: string[]
  otherExperiences?: OtherExperience[]
  otherExperienceSkills?: string[]
  workExperiences?: Experience[]
}

export default function AboutSection({
  skills = [],
  education,
  educationSkills = [],
  otherExperiences,
  otherExperienceSkills = [],
  workExperiences,
}: AboutSectionProps) {
  return (
    <section
      className="scroll-mt-28"
      id="about"
      aria-labelledby="about-heading"
    >
      <header className="mx-auto w-[calc(100%-32px)] max-w-[1400px] border-t border-black/10 py-16 sm:w-[calc(100%-48px)]">
        <p className="mb-4 font-mono text-[13px] font-bold tracking-[0.12em] uppercase">
          About
        </p>
        <h2
          className="m-0 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl"
          id="about-heading"
        >
          My experience and background
        </h2>
      </header>
      <WorkExperience
        title="Work Experience"
        experiences={workExperiences}
        skills={skills}
      />
      {(education === undefined || education.length > 0) && (
        <SchoolExperiences
          title="Education"
          experiences={education}
          skills={educationSkills}
        />
      )}
      {(otherExperiences === undefined || otherExperiences.length > 0) && (
        <OtherExperienceTimeline
          title="Other Experiences"
          experiences={otherExperiences}
          skills={otherExperienceSkills}
        />
      )}
      <SkillsSection />
    </section>
  )
}
