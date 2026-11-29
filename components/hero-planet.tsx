"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Stars } from "@react-three/drei"
import * as THREE from "three"

function Planet() {
  const planetRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (planetRef.current) planetRef.current.rotation.y += 0.0008
  })

  return (
    // position[1.2, 0, 0]: right of center but within frustum at fov=55
    <group position={[1.2, 0.2, 0]}>
      {/* Core planet — dark ocean blue */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.9, 64, 64]} />
        <meshStandardMaterial color="#0d1f35" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Outer atmosphere — wide halo, back-facing */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshStandardMaterial
          color="#2a7fc9"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Inner rim glow — front-facing thin shell */}
      <mesh scale={1.03}>
        <sphereGeometry args={[1.9, 32, 32]} />
        <meshStandardMaterial
          color="#5bb8ff"
          transparent
          opacity={0.05}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      {/* Primary blue key light from upper-left */}
      <pointLight position={[-5, 5, 3]} color="#5ba4ff" intensity={12} />
      {/* Subtle warm fill from opposite side */}
      <pointLight position={[5, -3, -3]} color="#ffffff" intensity={0.4} />

      <Stars
        radius={100}
        depth={50}
        count={2000}
        factor={3}
        saturation={0}
        fade
        speed={0.4}
      />

      <Planet />
    </>
  )
}

export default function HeroPlanet() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  )
}
