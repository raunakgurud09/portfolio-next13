"use client"

import { motion } from "framer-motion"
import { links } from "@/data/link"
import VoyagerViewer from "@/components/voyager/voyager-viewer"

export default function Main() {
  return (
    <section className="relative w-full pt-28 pb-20 flex items-center px-6 md:px-8">
      <div className="flex flex-col max-w-lg">

        <motion.p
          className="relative z-10 text-[10px] font-mono text-white/40 tracking-widest mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          01 / Raunak Gurud
        </motion.p>

        <motion.h1
          className="relative z-10 text-5xl md:text-7xl font-light tracking-tight leading-none"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <span className="text-white">Raunak</span>
          <br />
          <span className="text-white/40">Gurud</span>
        </motion.h1>

        <motion.p
          className="relative z-10 text-sm text-white/40 font-light mt-6 leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          Building software at Iden.
        </motion.p>

        <motion.div
          className="relative z-10 flex items-center space-x-4 text-xs text-white/40 mt-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        >
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">GitHub</a>
          <span className="text-white/20">·</span>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">Twitter</a>
          <span className="text-white/20">·</span>
          <a href={links.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">LinkedIn</a>
        </motion.div>

        {/* Voyager 1 — in flow under the links on phones; from md up it sits to the
            right of the name and may run past the 768px column into the margin.
            --voyager-size shrinks with the viewport so it never reaches the text
            (which ends ~270px into the column) or the viewport edge; the 24px
            of slack covers a classic scrollbar, which 100vw includes. */}
        <motion.div
          className="mt-10 md:mt-0 md:absolute md:left-[300px] md:top-1/2 md:-translate-y-1/2"
          style={{ "--voyager-size": "min(480px, calc(100vw - 324px - max(0px, (100vw - 768px) / 2)))" } as React.CSSProperties}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
        >
          <VoyagerViewer
            mode="hero"
            className="w-[300px] h-[300px] max-w-full md:w-[var(--voyager-size)] md:h-[var(--voyager-size)]"
          />
        </motion.div>

      </div>
    </section>
  )
}
