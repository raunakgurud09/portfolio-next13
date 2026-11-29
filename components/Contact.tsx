"use client"

import { motion } from "framer-motion"

export const Contact = () => (
  <motion.section
    className="flex flex-col space-y-3 px-4 pb-20"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true, margin: "-60px" }}
  >
    <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Contact</h3>
    <p className="text-white/50 font-light">
      Get in touch —{" "}
      <a
        href="mailto:raunakgurud2121@gmail.com"
        className="text-white hover:underline transition-colors"
      >
        raunakgurud2121@gmail.com
      </a>
    </p>
  </motion.section>
)
