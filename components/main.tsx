"use client"

import { motion } from "framer-motion"
import { links } from "@/data/link"

export default function Main() {
  return (
    <section className="relative w-full pt-28 pb-20 flex items-center px-4 md:px-0">
      <div className="flex flex-col space-y-5 max-w-lg">
        <motion.h1
          className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          Raunak Gurud
        </motion.h1>

        <motion.p
          className="text-base md:text-lg text-white/50 font-light"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          Full stack engineer. TypeScript · distributed systems.
        </motion.p>

        <motion.div
          className="flex items-center space-x-3 text-sm text-white/40"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        >
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">GitHub</a>
          <span>·</span>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">Twitter</a>
          <span>·</span>
          <a href={links.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">LinkedIn</a>
        </motion.div>
      </div>
    </section>
  )
}
