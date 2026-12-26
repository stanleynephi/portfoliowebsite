import WorkExperience, { type Experience } from "./worktimeline"

export interface OtherExperience {
  organisation: string
  period: string
  role: string
  description: string
  color?: string
}

const CHURCH = "Church"
const DARK = "#3d3d3d"

const volunteerExperiences: OtherExperience[] = [
  {
    organisation: CHURCH,
    period: "2023 - Present",
    role: "Ward Clerk",
    description:
      "Provide budget and member information to leaders, take minutes and manage meeting documents.",
  },
  {
    organisation: CHURCH,
    period: "2020 - 2022",
    role: "Full-Time Missionary",
    description:
      "Trained and led a zone of 20 to 35 missionaries as a Zone Leader.",
    color: DARK,
  },
  {
    organisation: CHURCH,
    period: "",
    role: "Ward Temple and Family History Consultant",
    description: "Served as the ward's temple and family history consultant.",
  },
]

export interface OtherExperienceTimelineProps {
  title?: string
  experiences?: OtherExperience[]
  skills?: string[]
}

export default function OtherExperienceTimeline({
  title = "Other Experiences",
  experiences = volunteerExperiences,
  skills = [],
}: OtherExperienceTimelineProps) {
  const timelineExperiences: Experience[] = experiences.map((experience) => ({
    companyname: experience.organisation,
    period: experience.period,
    role: experience.role,
    description: experience.description,
    color: experience.color,
  }))

  return (
    <WorkExperience
      title={title}
      experiences={timelineExperiences}
      skills={skills}
    />
  )
}
