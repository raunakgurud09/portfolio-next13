"use client"

import { motion } from "framer-motion"

export const Contact = () => (
  <motion.section
    className="flex flex-col space-y-4 px-6 md:px-8 pb-20"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true, margin: "-60px" }}
  >
    <p className="text-[10px] font-mono text-white/20 tracking-widest">06 / Contact</p>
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
