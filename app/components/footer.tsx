import { cacheLife } from "next/cache"
import BackToTopButton from "./back-to-top-button"

export default async function Footer() {
  "use cache"
  cacheLife("days")

  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto flex w-[calc(100%-32px)] max-w-[1400px] flex-col gap-3 pt-6 pb-32 text-[13px] leading-relaxed text-foreground/60 sm:w-[calc(100%-48px)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-7 md:py-7">
        <p className="m-0">
          &copy; {new Date().getFullYear()} Nuley N. Stanley. All rights
          reserved.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <span>Built with Next.js and Tailwind CSS</span>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  )
}
