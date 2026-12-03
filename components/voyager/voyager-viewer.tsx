"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import type { DragAxes } from "./voyager-canvas"

// Three.js and the model are only ever fetched through this import.
const VoyagerCanvas = dynamic(() => import("./voyager-canvas"), { ssr: false })

const EDGE_FADE = "radial-gradient(closest-side, #000 72%, transparent 100%)"
const LABEL = "text-[10px] font-mono text-white/20 tracking-widest"

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])
  return matches
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas")
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    return false
  }
}

export interface VoyagerViewerProps {
  mode: "hero" | "page"
  /** Sizes the box the model is drawn in; it must give the box a width and height. */
  className?: string
}

export default function VoyagerViewer({ mode, className = "" }: VoyagerViewerProps) {
  const router = useRouter()
  const box = useRef<HTMLDivElement>(null)

  const [webgl, setWebgl] = useState(false)
  const [ready, setReady] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  const coarse = useMediaQuery("(pointer: coarse)")
  const wide = useMediaQuery("(min-width: 768px)")
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")

  useEffect(() => {
    setWebgl(hasWebGL())
    const onVisibility = () => setTabVisible(!document.hidden)
    onVisibility()
    document.addEventListener("visibilitychange", onVisibility)
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    if (box.current) observer.observe(box.current)
    return () => {
      document.removeEventListener("visibilitychange", onVisibility)
      observer.disconnect()
    }
  }, [])

  const dragAxes: DragAxes = !coarse ? "free" : mode === "hero" && !wide ? "none" : "horizontal"
  const onReady = useCallback(() => setReady(true), [])
  const onActivate = useCallback(() => router.push("/voyager"), [router])

  const hint =
    mode === "page" ? "drag to rotate" : dragAxes === "none" ? "tap to explore" : "drag to rotate · click to explore"

  return (
    <div className="flex flex-col" data-voyager-viewer={mode}>
      <div
        ref={box}
        className={`relative transition-opacity duration-1000 ease-out ${ready ? "opacity-100" : "opacity-0"} ${className}`}
        // The long booms run past the frame; fade the edges so they dissolve into the page.
        style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
        aria-hidden="true"
      >
        {webgl && (
          <VoyagerCanvas
            mode={mode}
            paused={!onScreen || !tabVisible}
            autoRotate={!reducedMotion}
            dragAxes={dragAxes}
            onReady={onReady}
            onActivate={mode === "hero" ? onActivate : undefined}
          />
        )}
      </div>

      <div className={`${LABEL} flex flex-wrap items-center gap-x-3 gap-y-1 -mt-4 md:-mt-10 relative`}>
        {webgl && ready && <span>{hint}</span>}
        {mode === "hero" && (
          <Link href="/voyager" className="text-white/40 hover:text-white transition-colors duration-200">
            Explore Voyager →
          </Link>
        )}
        <span>Model: NASA/JPL-Caltech</span>
      </div>
    </div>
  )
}
