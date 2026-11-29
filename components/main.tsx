"use client"

import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { links } from "@/data/link"

const HeroPlanet = dynamic(() => import("./hero-planet"), { ssr: false })

export default function Main() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center px-4 md:px-0 overflow-hidden">
      <HeroPlanet />

      <div className="relative z-10 flex flex-col space-y-5 max-w-lg">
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
          Software engineer. Building products end-to-end.
        </motion.p>

        <motion.div
          className="flex items-center space-x-3 text-sm text-white/40"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        >
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <span>·</span>
          <a
            href={links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            Twitter
          </a>
          <span>·</span>
          <a
            href={links.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            LinkedIn
          </a>
        </motion.div>
      </div>

      <p className="absolute bottom-6 left-4 md:left-0 text-[10px] text-white/20 font-mono tracking-wider">
        Voyager 1 · 23.5B km from Earth
      </p>
    </section>
  )
}
