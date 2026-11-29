"use client"

import { motion } from "framer-motion"
import { experiences } from "@/data/experience.js"

export default function Experience() {
  return (
    <motion.section
      className="flex flex-col space-y-3 px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Experience</h3>
      <div className="flex flex-col">
        {experiences.map((exp) => (
          <a
            key={exp._id}
            href={exp.proof_of_work}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-baseline justify-between py-3 border-b border-white/5 transition-colors pl-3"
          >
            <span className="absolute left-0 top-0 h-full w-[2px] bg-white/0 group-hover:bg-white/30 transition-all duration-300" />
            <span className="text-xs text-white/30 w-44 shrink-0 group-hover:text-white/50 transition-colors duration-300">{exp.date}</span>
            <span className="text-sm text-white/70 group-hover:text-white transition-colors duration-300 flex-1">
              {exp.position}
            </span>
            <span className="text-sm text-white/30 group-hover:text-white/60 transition-colors duration-300 text-right">
              {exp.place_of_work} ↗
            </span>
          </a>
        ))}
      </div>
    </motion.section>
  )
}
