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
    <group position={[1.6, -0.2, 0]}>
      {/* Core planet */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.65, 64, 64]} />
        <meshStandardMaterial
          color="#1a4a7a"
          emissive="#050e1a"
          emissiveIntensity={1}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1.65, 32, 32]} />
        <meshStandardMaterial
          color="#2a7fc9"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      {/* Ambient keeps dark side from going full black */}
      <ambientLight intensity={0.6} />

      {/* Key light — physical units: intensity 150 at ~8 units = visible illuminance */}
      <pointLight position={[-4, 4, 4]} color="#88c4ff" intensity={150} />

      {/* Warm fill from opposite side */}
      <pointLight position={[4, -2, -4]} color="#ffffff" intensity={10} />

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
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 1.5]}
    >
      <Scene />
    </Canvas>
  )
}
