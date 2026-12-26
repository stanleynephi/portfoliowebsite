export interface ExperienceCardData {
  companyname: string
  period: string
  role: string
  description: string
  color?: string
}

export interface ExperienceCardProps {
  experience: ExperienceCardData
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <article className="rounded-2xl border border-black/10 bg-white/75 p-5 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="m-0 text-lg font-semibold text-[#171816]">
            {experience.companyname}
          </h3>
          <p className="mt-1 mb-0 text-sm font-medium text-[#171816]/65">
            {experience.role}
          </p>
        </div>
        {experience.period && (
          <p className="m-0 w-fit rounded-full bg-[#d8431f]/10 px-3 py-1 text-xs font-semibold text-[#9f3219]">
            {experience.period}
          </p>
        )}
      </div>
      <p className="mt-4 mb-0 text-sm leading-6 text-[#171816]/75">
        {experience.description}
      </p>
    </article>
  )
}
