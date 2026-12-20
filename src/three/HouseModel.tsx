import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import TechnicianModel from '@/three/TechnicianModel'
import ProtectionAnimation from '@/three/ProtectionAnimation'

// Brand colours (same as tailwind.config.js)
const GREEN = '#087A35'
const NAVY = '#092B55'
const LIME = '#55B52F'
const LIGHT = '#F2FAF1'

/* ------------------------------------------------------------------
   The house, built from simple shapes (no model file to download).
------------------------------------------------------------------- */
export function House() {
  return (
    <group>
      {/* Round base / lawn */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3.2, 3.2, 0.2, 48]} />
        <meshStandardMaterial color={LIGHT} />
      </mesh>
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[2.7, 2.7, 0.06, 48]} />
        <meshStandardMaterial color={LIME} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[2.4, 1.6, 2.2]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Roof: a 4-sided cone, turned so its edges line up with the walls */}
      <mesh position={[0, 2.15, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.93]}>
        <coneGeometry args={[1.98, 1.1, 4]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>

      {/* Chimney */}
      <mesh position={[0.7, 2.35, -0.3]}>
        <boxGeometry args={[0.3, 0.7, 0.3]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>

      {/* Door */}
      <mesh position={[0, 0.5, 1.13]}>
        <boxGeometry args={[0.55, 0.9, 0.06]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>
      <mesh position={[0.17, 0.5, 1.17]}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Windows */}
      {[-0.8, 0.8].map((x) => (
        <group key={x} position={[x, 1.1, 1.12]}>
          <mesh>
            <boxGeometry args={[0.55, 0.55, 0.05]} />
            <meshStandardMaterial color={NAVY} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[0.45, 0.45, 0.03]} />
            <meshStandardMaterial color="#BFE6FF" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------
   The whole scene: house + technician + shield + pests.
   The Hero section loads this file only on capable devices.
------------------------------------------------------------------- */
function SceneContent() {
  const group = useRef<Group>(null)

  // Slow, gentle turning back and forth
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.25 - 0.25
  })

  return (
    <group ref={group} position={[0, -1.2, 0]}>
      <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.35}>
        <House />
      </Float>

      <TechnicianModel position={[2.1, 0, 1.3]} />
      <ProtectionAnimation />
    </group>
  )
}

export default function HouseScene() {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 1.8, 8], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-label="3D illustration of a house protected from pests"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 6, 4]} intensity={1.3} />
      <directionalLight position={[-4, 3, -3]} intensity={0.4} color={LIME} />

      <SceneContent />
    </Canvas>
  )
}