import { links } from "@/data/link"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-white/5 mt-8">
      <div className="w-full md:w-[768px] mx-auto px-4 md:px-0 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-4 text-xs text-white/30">
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">GitHub</a>
          <span>·</span>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">Twitter</a>
          <span>·</span>
          <a href={links.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">LinkedIn</a>
          <span>·</span>
          <a href="mailto:raunakgurud2121@gmail.com" className="hover:text-white transition-colors duration-200">Email</a>
        </div>
        <p className="text-xs text-white/20">© {year} Raunak Gurud</p>
      </div>
    </footer>
  )
}
