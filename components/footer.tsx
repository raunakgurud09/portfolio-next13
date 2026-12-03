import Image from "next/image"
import { links } from "@/data/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full mt-16">

      {/* Links */}
      <div className="w-full md:w-[768px] mx-auto px-6 md:px-8">
      <div className="py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-white/[0.07]">
        <div className="flex items-center space-x-4 text-xs text-white/40">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">GitHub</a>
          <span>·</span>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">Twitter</a>
          <span>·</span>
          <a href={links.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">LinkedIn</a>
          <span>·</span>
          <a href="mailto:raunakgurud2121@gmail.com" className="hover:text-white transition-colors duration-200">Email</a>
        </div>
        <p className="text-xs text-white/30">© {year} Raunak Gurud</p>
      </div>
      </div>

      {/* Full-width illustration */}
      <div className="relative w-full h-[300px] md:h-[380px] overflow-hidden">
        {/* Top fade — blends into the black page */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
        <Image
          src="/images/footer.jpg"
          alt="Retro sci-fi space illustration"
          fill
          className="object-cover object-center"
          priority={false}
        />
      </div>

    </footer>
  )
}
