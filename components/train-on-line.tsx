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
      {/* ── Car 1 — Locomotive (red) ── */}
      {/* Body fill */}
      <rect x="2" y="1" width="16" height="36" rx="3" fill="#C0392B" fillOpacity="0.9" />
      {/* Body outline */}
      <rect x="2" y="1" width="16" height="36" rx="3" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" />
      {/* Front cab window */}
      <rect x="5" y="3.5" width="10" height="7" rx="1.5" fill="white" fillOpacity="0.3" />
      {/* Horizontal stripe */}
      <rect x="2" y="22" width="16" height="1.5" fill="white" fillOpacity="0.15" />
      {/* Left wheels */}
      <rect x="0"  y="8"  width="2" height="5" rx="1" fill="#888" />
      <rect x="0"  y="26" width="2" height="5" rx="1" fill="#888" />
      {/* Right wheels */}
      <rect x="18" y="8"  width="2" height="5" rx="1" fill="#888" />
      <rect x="18" y="26" width="2" height="5" rx="1" fill="#888" />

      {/* ── Coupling ── */}
      <rect x="8" y="38" width="4" height="8" rx="1" fill="white" fillOpacity="0.12" />

      {/* ── Car 2 — Passenger (blue) ── */}
      {/* Body fill */}
      <rect x="2" y="47" width="16" height="36" rx="3" fill="#2563EB" fillOpacity="0.85" />
      {/* Body outline */}
      <rect x="2" y="47" width="16" height="36" rx="3" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" />
      {/* Windows — left column */}
      <rect x="3.5" y="51" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      <rect x="3.5" y="60" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      <rect x="3.5" y="69" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      {/* Windows — right column */}
      <rect x="11.5" y="51" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      <rect x="11.5" y="60" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      <rect x="11.5" y="69" width="5" height="4" rx="1" fill="white" fillOpacity="0.22" />
      {/* Yellow stripe along side */}
      <rect x="2" y="57" width="16" height="1.5" fill="#F59E0B" fillOpacity="0.5" />
      {/* Left wheels */}
      <rect x="0"  y="54" width="2" height="5" rx="1" fill="#888" />
      <rect x="0"  y="72" width="2" height="5" rx="1" fill="#888" />
      {/* Right wheels */}
      <rect x="18" y="54" width="2" height="5" rx="1" fill="#888" />
      <rect x="18" y="72" width="2" height="5" rx="1" fill="#888" />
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
        left: "calc(50% - 384px - 10px)",
      }}
    >
      <TrainSVG />
    </motion.div>
  )
}
