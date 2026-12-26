export default function PreviousWorkSection() {
  return (
    <section
      aria-labelledby="previous-work-heading"
      className="mx-auto w-[calc(100%-32px)] max-w-[1400px] py-16 sm:w-[calc(100%-48px)]"
      id="previous-work"
    >
      <header className="mb-8">
        <p className="mb-3 font-mono text-[13px] font-bold tracking-[0.12em] uppercase">
          Selected project
        </p>
        <h2
          className="m-0 text-3xl font-semibold tracking-[-0.04em]"
          id="previous-work-heading"
        >
          Previous Work
        </h2>
      </header>
      <article className="rounded-2xl border border-black/10 bg-white/75 p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-2 font-mono text-xs font-bold tracking-[0.1em] text-[#9f3219] uppercase">
              Website · Landing pages
            </p>
            <h3 className="m-0 text-xl font-semibold text-[#171816]">
              NCOGA
            </h3>
            <p className="mt-4 mb-0 text-sm leading-6 text-[#171816]/75 sm:text-base">
              Built and shipped landing pages for the NCOGA youth website with
              minimal supervision, working with the organization to shape ideas
              that fit its budget.
            </p>
          </div>
          <a
            aria-label="Visit NCOGA website (opens in a new tab)"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#171816] px-4 text-sm font-semibold text-[#f7f7f4] no-underline transition-colors hover:bg-[#d8431f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8431f]"
            href="https://www.ncoga.com/"
            rel="noreferrer"
            target="_blank"
          >
            Visit ncoga.com
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </article>
    </section>
  )
}
