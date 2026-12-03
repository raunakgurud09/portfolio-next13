"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import type { DragAxes } from "./voyager-canvas"

// Three.js and the model are only ever fetched through this import.
const VoyagerCanvas = dynamic(() => import("./voyager-canvas"), { ssr: false })

const EDGE_FADE = "radial-gradient(closest-side, #000 80%, transparent 100%)"
const LABEL = "text-[10px] font-mono text-white/40 tracking-widest"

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

// Probed once per page load. The throwaway context is released straight away:
// browsers cap live WebGL contexts, and one leaked probe per mount would
// eventually evict the real renderer after enough navigations.
let webglSupport: boolean | undefined
function hasWebGL(): boolean {
  if (webglSupport !== undefined) return webglSupport
  try {
    const canvas = document.createElement("canvas")
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null
    gl?.getExtension("WEBGL_lose_context")?.loseContext()
    webglSupport = !!gl
  } catch {
    webglSupport = false
  }
  return webglSupport
}

/** Anything that goes wrong in the 3D layer (the code chunk failing to load, the
 *  renderer failing to start, an error inside the scene) must cost the visitor
 *  only the model, never the page. */
class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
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
        // Until the model is on screen the box is invisible, so it must not take clicks either.
        className={`relative transition-opacity duration-1000 ease-out ${ready ? "opacity-100" : "opacity-0 pointer-events-none"} ${className}`}
        aria-hidden="true"
      >
        {/* The drawing area bleeds 20% past the layout box on every side, so the long
            booms and antennas run well clear of the spacecraft before the edge fade
            dissolves them. The box itself still defines the layout. */}
        <div className="absolute -inset-[20%]" style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}>
        {webgl && (
          <CanvasBoundary>
          <VoyagerCanvas
            mode={mode}
            paused={!onScreen || !tabVisible}
            autoRotate={!reducedMotion}
            dragAxes={dragAxes}
            onReady={onReady}
            // fiber gives its wrapper pointer-events: auto, so the invisible box would
            // still receive clicks; only navigate once the model is actually showing.
            onActivate={mode === "hero" && ready ? onActivate : undefined}
          />
          </CanvasBoundary>
        )}
        </div>
      </div>

      <div className={`${LABEL} flex flex-wrap items-center gap-x-3 gap-y-1 -mt-4 md:-mt-10 relative`}>
        {webgl && ready && <span>{hint}</span>}
        {mode === "hero" && (
          <Link href="/voyager" className="text-white/60 hover:text-white transition-colors duration-200">
            Explore Voyager →
          </Link>
        )}
        <span>Model: NASA/JPL-Caltech</span>
      </div>
    </div>
  )
}
