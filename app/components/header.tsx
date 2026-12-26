/**import the navigation component into the header */
import Navigation, { MobileNavigation } from "./navigation"

/**a header container for the naviagation and other header components */
export default function Header() {
  return (
    <>
      <header className="fixed top-4 left-3 z-50 w-16 md:right-6 md:left-6 md:w-auto">
        <div className="mx-auto flex h-16 w-16 items-center justify-center md:h-[72px] md:w-full md:max-w-[1400px] md:justify-between md:rounded-[22px] md:border md:border-white/70 md:bg-[#f7f7f4]/85 md:px-5 md:shadow-[0_10px_36px_rgba(23,24,22,0.12)] md:backdrop-blur-2xl">
          <Navigation />
        </div>
      </header>
      <MobileNavigation />
    </>
  )
}
