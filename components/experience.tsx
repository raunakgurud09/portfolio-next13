import { experiences } from "@/data/experience.js"

export default function Experience() {
  return (
    <section className="flex flex-col space-y-3 px-4">
      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Experience</h3>
      <div className="flex flex-col">
        {experiences.map((exp) => (
          <a
            key={exp._id}
            href={exp.proof_of_work}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between py-3 border-b border-white/5 hover:border-white/20 transition-colors"
          >
            <span className="text-xs text-white/30 w-44 shrink-0">{exp.date}</span>
            <span className="text-sm text-white/80 group-hover:text-white transition-colors flex-1">
              {exp.position}
            </span>
            <span className="text-sm text-white/40 group-hover:text-white/70 transition-colors text-right">
              {exp.place_of_work} ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
