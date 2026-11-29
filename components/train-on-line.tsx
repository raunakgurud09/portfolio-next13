"use client"

import { useScroll, useTransform, motion } from "framer-motion"

function TrainSVG() {
  return (
    <svg
      width="18"
      height="38"
      viewBox="0 0 18 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main body */}
      <rect x="2" y="2" width="14" height="34" rx="3" stroke="white" strokeWidth="1.2" strokeOpacity="0.5" />

      {/* Front cab window */}
      <rect x="5" y="4.5" width="8" height="6" rx="1" fill="white" fillOpacity="0.12" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" />

      {/* Cabin divider line */}
      <line x1="2" y1="17" x2="16" y2="17" stroke="white" strokeOpacity="0.15" strokeWidth="0.8" />

      {/* Rear window */}
      <rect x="5" y="27.5" width="8" height="5" rx="1" fill="white" fillOpacity="0.08" stroke="white" strokeWidth="0.8" strokeOpacity="0.2" />

      {/* Left wheels */}
      <rect x="0" y="7"  width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />
      <rect x="0" y="19" width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />
      <rect x="0" y="28" width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />

      {/* Right wheels */}
      <rect x="16" y="7"  width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />
      <rect x="16" y="19" width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />
      <rect x="16" y="28" width="2" height="5" rx="1" fill="white" fillOpacity="0.35" />
    </svg>
  )
}

export default function TrainOnLine() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["8vh", "88vh"])

  return (
    <motion.div
      className="fixed hidden md:block pointer-events-none z-10"
      style={{
        y,
        // Centre the 18px-wide train on the left guide line
        left: "calc(50% - 384px - 9px)",
      }}
    >
      <TrainSVG />
    </motion.div>
  )
}
