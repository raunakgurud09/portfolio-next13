"use client"

import { useScroll, useTransform, motion } from "framer-motion"

function TrainSVG() {
  return (
    // 20px wide — body overhangs 4px beyond each rail (rails at x=4 and x=16)
    <svg
      width="20"
      height="44"
      viewBox="0 0 20 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Body */}
      <rect x="1" y="1" width="18" height="42" rx="3"
        fill="white" fillOpacity="0.06"
        stroke="white" strokeWidth="1.2" strokeOpacity="0.55" />

      {/* Front cab window */}
      <rect x="4" y="4" width="12" height="8" rx="1.5"
        fill="white" fillOpacity="0.15"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.3" />

      {/* Body divider */}
      <line x1="1" y1="27" x2="19" y2="27"
        stroke="white" strokeOpacity="0.15" strokeWidth="1" />

      {/* Rear window */}
      <rect x="5" y="31" width="10" height="7" rx="1.5"
        fill="white" fillOpacity="0.1"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.25" />

      {/* Wheels — centred on rails at x=4 (left) and x=16 (right) */}
      <rect x="1.5" y="9"  width="5" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="13.5" y="9"  width="5" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="1.5" y="29" width="5" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="13.5" y="29" width="5" height="5" rx="1" fill="white" fillOpacity="0.45" />
    </svg>
  )
}

export default function TrainOnLine() {
  const { scrollYProgress } = useScroll()

  const y = useTransform(scrollYProgress, [0, 0.9], ["6vh", "78vh"])
  const opacity = useTransform(scrollYProgress, [0.75, 0.9], [1, 0])

  return (
    <motion.div
      className="fixed hidden md:block pointer-events-none z-10"
      style={{
        y,
        opacity,
        // Centre the 20px train on the 12px track (track left at 50%-390px)
        left: "calc(50% - 390px - 4px)",
      }}
    >
      <TrainSVG />
    </motion.div>
  )
}
