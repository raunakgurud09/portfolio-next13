import { projects } from "@/data/projects.js"

export default function Project() {
  return (
    <section className="flex flex-col space-y-3 px-4">
      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Projects</h3>
      <div className="flex flex-col">
        {projects.map((proj) => (
          <a
            key={proj._id}
            href={proj.live_website ?? proj.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between py-3 border-b border-white/5 hover:border-white/20 transition-colors"
          >
            <span className="text-xs text-white/30 w-44 shrink-0">{proj.date}</span>
            <span className="text-sm text-white/80 group-hover:text-white transition-colors flex-1">
              {proj.name}
            </span>
            <span className="text-xs text-white/30 group-hover:text-white/60 transition-colors text-right">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
