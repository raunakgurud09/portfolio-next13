"use client"

import { motion } from "framer-motion"

export const About = () => (
  <motion.section
    className="flex flex-col space-y-3 px-4 max-w-xl"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true, margin: "-60px" }}
  >
    <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Background</h3>
    <p className="text-white/70 font-light leading-relaxed">
      Full stack engineer at{" "}
      <a href="https://idenhq.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
        Iden
      </a>
      , building identity governance infrastructure — provisioning, offboarding, and access
      reviews across enterprise apps. Previously at{" "}
      <a href="https://getsaral.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
        SARAL
      </a>{" "}
      and{" "}
      <a href="https://www.fullcover.in" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
        Fullcover
      </a>
      . Computer engineering from Mumbai University.
    </p>
    <p className="text-white/40 font-light leading-relaxed">
      I like building things that work and look good doing it.
      Outside of code: walking, friends, swimming.
    </p>
  </motion.section>
)
