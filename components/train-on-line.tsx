"use client"

import { useScroll, useTransform, motion } from "framer-motion"

function TrainSVG() {
  return (
    <svg
      width="20"
      height="84"
      viewBox="0 0 20 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── Car 1 — Locomotive ── */}
      <rect x="2" y="1" width="16" height="36" rx="3"
        fill="white" fillOpacity="0.06"
        stroke="white" strokeWidth="1.2" strokeOpacity="0.55" />
      {/* Front cab window */}
      <rect x="5" y="3.5" width="10" height="7" rx="1.5"
        fill="white" fillOpacity="0.15"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.3" />
      {/* Centre stripe */}
      <line x1="2" y1="22" x2="18" y2="22" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
      {/* Rear window */}
      <rect x="6" y="27" width="8" height="5" rx="1"
        fill="white" fillOpacity="0.08"
        stroke="white" strokeWidth="0.7" strokeOpacity="0.25" />
      {/* Wheels — sit on the rails */}
      <rect x="0"  y="8"  width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="18" y="8"  width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="0"  y="26" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="18" y="26" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />

      {/* ── Coupling ── */}
      <rect x="8" y="38" width="4" height="8" rx="1" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="0.6" strokeOpacity="0.2" />

      {/* ── Car 2 — Passenger ── */}
      <rect x="2" y="47" width="16" height="36" rx="3"
        fill="white" fillOpacity="0.06"
        stroke="white" strokeWidth="1.2" strokeOpacity="0.55" />
      {/* Window pairs — left column */}
      <rect x="3.5" y="51"   width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      <rect x="3.5" y="60.5" width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      <rect x="3.5" y="70"   width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      {/* Window pairs — right column */}
      <rect x="12" y="51"   width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      <rect x="12" y="60.5" width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      <rect x="12" y="70"   width="4.5" height="4" rx="1" fill="white" fillOpacity="0.15" />
      {/* Waist stripe */}
      <line x1="2" y1="58" x2="18" y2="58" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
      {/* Wheels */}
      <rect x="0"  y="54" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="18" y="54" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="0"  y="72" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
      <rect x="18" y="72" width="2" height="5" rx="1" fill="white" fillOpacity="0.45" />
    </svg>
  )
}

export default function TrainOnLine() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["6vh", "82vh"])

  return (
    <motion.div
      className="fixed hidden md:block pointer-events-none z-10"
      style={{
        y,
        left: "calc(50% - 394px)",
      }}
    >
      <TrainSVG />
    </motion.div>
  )
}
