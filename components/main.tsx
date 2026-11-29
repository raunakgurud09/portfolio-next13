"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { links } from "@/data/link"

export default function Main() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center px-4 md:px-0 overflow-hidden">

      {/* Hubble Ultra Deep Field — fades in from right */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/space-hero.jpg"
          alt="Hubble Ultra Deep Field"
          fill
          className="object-cover object-right opacity-60"
          priority
        />
        {/* Gradient mask: left side pure black, right side reveals image */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Text content */}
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
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">GitHub</a>
          <span>·</span>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">Twitter</a>
          <span>·</span>
          <a href={links.linkedIn} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">LinkedIn</a>
        </motion.div>
      </div>

      <p className="absolute bottom-6 right-6 text-[10px] text-white/25 font-mono tracking-wider">
        Voyager 1 just crossed 1 light day from Earth
      </p>
    </section>
  )
}
