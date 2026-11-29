"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { links } from "@/data/link"

export default function Main() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center px-4 md:px-0 overflow-hidden bg-black">

      {/* ── Planet scene ── */}
      <div className="absolute inset-0 pointer-events-none select-none">

        {/* Sun — top-right, large, bleeds off edge */}
        <div className="planet-float-1 absolute -top-10 -right-10 w-44 h-44 md:w-56 md:h-56 opacity-85">
          <Image
            src="/images/planets/status.png"
            alt="Sun"
            fill
            className="object-contain"
            style={{ filter: "drop-shadow(0 0 40px rgba(255,120,0,0.6))" }}
          />
        </div>

        {/* Jupiter — upper right quadrant */}
        <div className="planet-float-2 absolute top-[12%] right-[28%] md:right-[32%] w-16 h-16 md:w-20 md:h-20 opacity-75">
          <Image src="/images/planets/analyze.png" alt="Jupiter" fill className="object-contain" />
        </div>

        {/* Earth — main planet, CSS spinning */}
        <div className="planet-float-1 absolute top-[18%] right-[8%] md:right-[14%]">
          <div className="relative">
            {/* Atmosphere outer glow */}
            <div className="earth-atmos absolute -inset-3 rounded-full" />
            {/* Spinning sphere */}
            <div
              className="earth-spin relative rounded-full overflow-hidden"
              style={{ width: 256, height: 256 }}
            >
              {/* Shading overlay */}
              <div className="earth-shade absolute inset-0 rounded-full z-10" />
            </div>
          </div>
        </div>

        {/* Mars — lower right */}
        <div className="planet-float-3 absolute bottom-[22%] right-[10%] md:right-[15%] w-14 h-14 md:w-16 md:h-16 opacity-70">
          <Image src="/images/planets/software.png" alt="Mars" fill className="object-contain" />
        </div>

        {/* Mercury — far bottom right */}
        <div className="planet-float-4 absolute bottom-[38%] right-[4%] md:right-[6%] w-9 h-9 md:w-11 md:h-11 opacity-50">
          <Image src="/images/planets/optimize.png" alt="Mercury" fill className="object-contain" />
        </div>

        {/* Left gradient — keeps text readable against the planet scene */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent" />
      </div>

      {/* ── Text ── */}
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
