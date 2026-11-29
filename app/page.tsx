import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import Blog from "@/components/blog"
import Experience from "@/components/experience"
import Main from "@/components/main"
import Project from "@/components/project"

export default function Home() {
  return (
    <main className="flex flex-col w-full md:w-[768px] mx-auto space-y-16 text-white/80 pb-32 md:pl-8">
      <Main />
      <About />
      <Experience />
      <Project />
      <Blog />
      <Contact />
    </main>
  )
}
