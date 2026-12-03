"use client"

import { motion } from "framer-motion"
import { experiences } from "@/data/experience.js"
import ListRow from "@/components/list-row"

export default function Experience() {
  return (
    <motion.section
      className="flex flex-col space-y-4 px-6 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <p className="text-[10px] font-mono text-white/40 tracking-widest">03 / Experience</p>
      <div className="flex flex-col">
        {experiences.map((exp) => (
          <ListRow
            key={exp._id}
            href={exp.proof_of_work}
            external
            date={exp.date}
            title={exp.position}
            meta={<>{exp.place_of_work} ↗</>}
          />
        ))}
      </div>
    </motion.section>
  )
}
