"use client"

import { useScroll, useTransform, motion } from "framer-motion"

function TrainSVG() {
  return (
    // 28px wide — body overhangs 4px beyond each rail (rails at x=4 and x=24)
    <svg
      width="28"
      height="44"
      viewBox="0 0 28 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Body — wider than the track gauge, overhangs rails */}
      <rect x="1" y="1" width="26" height="42" rx="4"
        fill="white" fillOpacity="0.06"
        stroke="white" strokeWidth="1.2" strokeOpacity="0.55" />

      {/* Front cab window */}
      <rect x="6" y="4" width="16" height="9" rx="2"
        fill="white" fillOpacity="0.15"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.3" />

      {/* Body divider */}
      <line x1="1" y1="27" x2="27" y2="27"
        stroke="white" strokeOpacity="0.15" strokeWidth="1" />

      {/* Rear window */}
      <rect x="8" y="31" width="12" height="7" rx="1.5"
        fill="white" fillOpacity="0.1"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.25" />

      {/* Wheels — centred on the rail lines (x=4 left rail, x=24 right rail) */}
      <rect x="1.5" y="9"  width="5" height="6" rx="1.2" fill="white" fillOpacity="0.45" />
      <rect x="21.5" y="9"  width="5" height="6" rx="1.2" fill="white" fillOpacity="0.45" />
      <rect x="1.5" y="29" width="5" height="6" rx="1.2" fill="white" fillOpacity="0.45" />
      <rect x="21.5" y="29" width="5" height="6" rx="1.2" fill="white" fillOpacity="0.45" />
    </svg>
  )
}

export default function TrainOnLine() {
  const { scrollYProgress } = useScroll()

  // Move from top to ~80 vh, then stop
  const y = useTransform(scrollYProgress, [0, 0.9], ["6vh", "78vh"])

  // Fade out as it approaches the footer illustration
  const opacity = useTransform(scrollYProgress, [0.75, 0.9], [1, 0])

  return (
    <motion.div
      className="fixed hidden md:block pointer-events-none z-10"
      style={{
        y,
        opacity,
        // 4px overhang to the left of the left rail
        left: "calc(50% - 394px - 4px)",
      }}
    >
      <TrainSVG />
    </motion.div>
  )
}
