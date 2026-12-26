"use client"

import { useId, useRef } from "react"

export interface SkillsCardData {
  title: string
  description: string
  items: string[]
}

export interface SkillsCardProps {
  skills: SkillsCardData
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const dialogId = useId()
  const dialogTitleId = useId()

  return (
    <article className="relative rounded-2xl border border-black/10 bg-white/75 p-5 shadow-sm backdrop-blur-sm transition-[scale,box-shadow] duration-300 ease-out hover:z-10 hover:scale-[1.03] hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:scale-100 sm:p-6">
      <header className="mb-5">
        <h3 className="m-0 text-lg font-semibold text-[#171816]">
          {skills.title}
        </h3>
        <p className="mt-1 mb-0 text-sm leading-6 text-[#171816]/75">
          {skills.description}
        </p>
      </header>
      <button
        aria-controls={dialogId}
        aria-haspopup="dialog"
        className="flex w-full items-center justify-between rounded-lg py-2 text-left text-sm font-semibold text-[#9f3219] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#9f3219]"
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        <span>View skills</span>
        <span aria-hidden="true">+</span>
      </button>
      <dialog
        aria-labelledby={dialogTitleId}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-black/10 bg-white p-6 text-[#171816] shadow-xl backdrop:bg-black/50"
        id={dialogId}
        ref={dialogRef}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h3
              className="m-0 text-xl font-semibold text-[#171816]"
              id={dialogTitleId}
            >
              {skills.title}
            </h3>
            <p className="mt-2 mb-0 text-sm leading-6 text-[#171816]/75">
              {skills.description}
            </p>
          </div>
          <form method="dialog">
            <button
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[#9f3219] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#9f3219]"
              aria-label="Close skill details"
            >
              X
            </button>
          </form>
        </div>
        <ul
          className="m-0 flex list-none flex-wrap gap-2 p-0"
          aria-label={`${skills.title} skills`}
        >
          {skills.items.map((item, index) => (
            <li
              className="rounded-full bg-[#d8431f]/10 px-3 py-1.5 text-sm font-medium text-[#9f3219]"
              key={`${item}-${index}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </dialog>
    </article>
  )
}
