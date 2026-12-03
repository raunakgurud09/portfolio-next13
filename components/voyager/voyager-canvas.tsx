"use client"

// The only file allowed to import three / fiber / drei. Load it through
// next/dynamic with ssr: false (see voyager-viewer.tsx) so no other route
// pays for it.

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js"
import { isClick, type Point } from "@/lib/is-click"

const MODEL_URL = "/models/voyager.glb"
const RESUME_AUTOROTATE_MS = 2000
// In the model's own units (metres): the bus sits just above the origin and the
// RTG and science booms reach about 3.9 m either side of it.
const BODY_CENTRE = new THREE.Vector3(0, 1.1, 0)
// 4.1 m fills the layout box; the canvas is 1.4x the box (see the viewer), so
// 4.1 * 1.4 keeps the spacecraft the same size on screen with more room around it.
const BODY_RADIUS = 5.74

export type DragAxes = "free" | "horizontal" | "none"

export interface VoyagerCanvasProps {
  mode: "hero" | "page"
  paused: boolean
  autoRotate: boolean
  dragAxes: DragAxes
  onReady: () => void
  onActivate?: () => void
}

/** Loads the model once. Returns null while loading and also if loading fails:
 *  a failed download must leave an empty frame, never an error on the page.
 *  (Loaded by hand rather than with drei's suspending useGLTF so the failure is
 *  caught here; the meshopt decoder ships with three, nothing comes from a CDN.) */
function useVoyagerScene(): THREE.Group | null {
  const [scene, setScene] = useState<THREE.Group | null>(null)
  useEffect(() => {
    let cancelled = false
    const loader = new GLTFLoader()
    loader.setMeshoptDecoder(MeshoptDecoder)
    loader
      .loadAsync(MODEL_URL)
      .then((gltf) => {
        if (!cancelled) setScene(gltf.scene)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])
  return scene
}

function Model({ scene, onReady }: { scene: THREE.Group; onReady: () => void }) {
  const { object, scale, offset } = useMemo(() => {
    const object = scene
    object.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (!mesh.isMesh) return
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      for (const m of materials as THREE.MeshStandardMaterial[]) {
        if (m.name === "brass") {
          // Authored fully metallic; with no environment to reflect it would
          // render black. Treat it as a satin gold instead.
          m.metalness = 0.35
          m.roughness = 0.45
        }
        if (m.map) m.map.anisotropy = 8
      }
    })
    // Frame the spacecraft body (dish, bus, RTG and science booms), not the whole
    // bounding box: the 13 m magnetometer boom and the whip antennas are several
    // times longer than the body and would shrink it to a speck. They run out of
    // frame instead, and the viewer fades the frame edges so they dissolve.
    return { object, scale: 1 / BODY_RADIUS, offset: BODY_CENTRE.clone().multiplyScalar(-1) }
  }, [scene])

  useEffect(() => {
    onReady()
  }, [onReady])

  return (
    // Starting pose: dish toward the viewer, Golden Record side visible,
    // the long magnetometer boom running away up and to the right.
    <group rotation={[0.35, -2.25, 0.12]}>
      <group scale={scale}>
        <primitive object={object} position={offset} />
      </group>
    </group>
  )
}

/** Lights ride with the camera, so turning the model feels like turning an
 *  object in your hand under a fixed lamp rather than walking round to its dark side. */
function CameraLights() {
  const rig = useRef<THREE.Group>(null)
  useFrame(({ camera }) => {
    rig.current?.quaternion.copy(camera.quaternion)
  })
  return (
    <group ref={rig}>
      {/* Key: hard, from upper left, slightly in front */}
      <directionalLight position={[-3.2, 3.4, 2.6]} intensity={4.2} color="#fff4e6" />
      {/* Rim: faint, from behind right, picks the dark edge out of the black */}
      <directionalLight position={[3.5, 0.8, -3]} intensity={0.9} color="#9db8ff" />
    </group>
  )
}

function Controls({ autoRotate, dragAxes }: { autoRotate: boolean; dragAxes: DragAxes }) {
  const controls = useRef<any>(null)
  const dragging = useRef(false)
  const resumeAt = useRef(0)
  const eventTarget = useThree((s) => s.events.connected as HTMLElement | undefined)

  // fiber and OrbitControls both force touch-action: none on the element that
  // receives pointer events (the wrapper div around the canvas), which swallows
  // page scrolling on touch screens. Hand vertical gestures back to the page.
  // Runs after OrbitControls' own effect.
  useEffect(() => {
    if (!eventTarget) return
    // pan-y even when dragging is free: a mouse is unaffected by touch-action, and a
    // finger on a touch-screen laptop then scrolls vertically and rotates horizontally.
    eventTarget.style.touchAction = dragAxes === "none" ? "auto" : "pan-y"
  }, [eventTarget, dragAxes])

  useFrame(() => {
    const c = controls.current
    if (!c) return
    c.autoRotate = autoRotate && !dragging.current && performance.now() >= resumeAt.current
  })

  const polar = Math.PI / 2 - 0.12
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableZoom={false}
      enablePan={false}
      enableRotate={dragAxes !== "none"}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.9}
      autoRotateSpeed={0.9}
      minPolarAngle={dragAxes === "horizontal" ? polar : 0.15}
      maxPolarAngle={dragAxes === "horizontal" ? polar : Math.PI - 0.15}
      onStart={() => {
        dragging.current = true
      }}
      onEnd={() => {
        dragging.current = false
        resumeAt.current = performance.now() + RESUME_AUTOROTATE_MS
      }}
    />
  )
}

export default function VoyagerCanvas({ mode, paused, autoRotate, dragAxes, onReady, onActivate }: VoyagerCanvasProps) {
  const down = useRef<Point | null>(null)
  const scene = useVoyagerScene()
  const draggable = dragAxes !== "none"

  return (
    <Canvas
      data-voyager-mode={mode}
      frameloop={paused ? "never" : "always"}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ fov: 30, position: [0, 0.35, 4.3], near: 0.1, far: 50 }}
      className={draggable ? "cursor-grab active:cursor-grabbing" : onActivate ? "cursor-pointer" : undefined}
      onPointerDown={(e) => {
        // Only a primary-button press (or a touch) can become a click.
        down.current = e.button === 0 && e.isPrimary ? { x: e.clientX, y: e.clientY } : null
      }}
      onPointerUp={(e) => {
        const start = down.current
        down.current = null
        if (start && onActivate && isClick(start, { x: e.clientX, y: e.clientY })) onActivate()
      }}
      onPointerCancel={() => {
        down.current = null
      }}
    >
      <ambientLight intensity={0.22} />
      <CameraLights />
      {scene && <Model scene={scene} onReady={onReady} />}
      <Controls autoRotate={autoRotate} dragAxes={dragAxes} />
    </Canvas>
  )
}
