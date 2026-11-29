"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Stars } from "@react-three/drei"
import * as THREE from "three"

function Planet() {
  const planetRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.0008
    }
  })

  return (
    <group position={[2.2, 0, 0]}>
      {/* Core planet */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshStandardMaterial
          color="#0a0d1a"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {/* Atmosphere glow — additive blending gives the rim light effect */}
      <mesh ref={atmosphereRef} scale={1.08}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#1a6fa8"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Thin bright rim */}
      <mesh scale={1.04}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#4fc3f7"
          transparent
          opacity={0.04}
          side={THREE.FrontSide}
        />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      {/* Ambient — very dim, keeps the dark side visible but barely */}
      <ambientLight intensity={0.04} />

      {/* Key light — blue from upper-left, creates the lit crescent */}
      <pointLight position={[-6, 4, 4]} color="#6ab4ff" intensity={6} />

      {/* Fill light — slightly warm, opposite side, almost nothing */}
      <pointLight position={[6, -2, -4]} color="#ffffff" intensity={0.3} />

      <Stars
        radius={120}
        depth={60}
        count={1800}
        factor={3}
        saturation={0}
        fade
        speed={0.3}
      />

      <Planet />
    </>
  )
}

export default function HeroPlanet() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  )
}
