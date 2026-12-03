"use client"

import { motion } from "framer-motion"
import { projects } from "@/data/projects.js"
import ListRow from "@/components/list-row"

export default function Project() {
  return (
    <motion.section
      className="flex flex-col space-y-4 px-6 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <p className="text-[10px] font-mono text-white/40 tracking-widest">04 / Projects</p>
      <div className="flex flex-col">
        {projects.map((proj) => (
          <ListRow
            key={proj._id}
            href={proj.live_website ?? proj.github}
            external
            date={proj.date}
            title={proj.name}
            meta={<>{proj.skills.slice(0, 3).join(" · ")} ↗</>}
            metaDesktopOnly
          />
        ))}
      </div>
    </motion.section>
  )
}
