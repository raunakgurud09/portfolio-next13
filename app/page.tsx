import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import Blog from "@/components/blog"
import Experience from "@/components/experience"
import Main from "@/components/main"
import Project from "@/components/project"
import TrainOnLine from "@/components/train-on-line"

export default function Home() {
  return (
    <>
    {/* Double track + train — home page only */}
    <div className="fixed inset-y-0 hidden md:block pointer-events-none z-0" style={{ left: 'calc(50% - 390px)', width: '12px', borderLeft: '1px solid rgba(255,255,255,0.18)', borderRight: '1px solid rgba(255,255,255,0.18)' }} aria-hidden="true" />
    <TrainOnLine />
    <main className="flex flex-col w-full md:w-[768px] mx-auto space-y-16 text-white/80 pb-32 md:pl-8">
      <Main />
      <About />
      <Experience />
      <Project />
      <Blog />
      <Contact />
    </main>
    </>
  )
}
