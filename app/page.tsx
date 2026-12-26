/**import header */
import Header from "./components/header"
import HeroSection from "./components/herosection"
import Aboutsection from "./components/aboutsection"
import PreviousWorkSection from "./components/ui/previouswork"
import ContactSection from "./components/contactsection"
import Footer from "./components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-6 md:pb-0">
        <HeroSection />
        <Aboutsection />
        {/* <section
          className="mx-auto min-h-[400px] w-[calc(100%-32px)] max-w-6xl scroll-mt-30 border-t border-black/10 py-20 sm:w-[calc(100%-48px)]"
          id="projects"
        >
          <p className="m-0 font-mono text-[13px] font-bold tracking-[0.12em] uppercase">
            Projects
          </p>
        </section> */}
        <PreviousWorkSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
