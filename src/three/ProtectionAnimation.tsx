import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ExtrudeGeometry, Shape } from 'three'
import type { Group, Mesh } from 'three'

const GREEN = '#087A35'
const NAVY = '#092B55'
const LIME = '#55B52F'
const PEST = '#3a2a1a'

/* ------------------------------------------------------------------
   Builds a shield outline. "size" lets us reuse it for the outer
   (navy) and inner (green) layers.
------------------------------------------------------------------- */
function createShieldShape(size: number) {
  const s = new Shape()
  s.moveTo(0, 2.1 * size)
  s.lineTo(1.5 * size, 1.6 * size)
  s.lineTo(1.5 * size, 0.3 * size)
  s.quadraticCurveTo(1.5 * size, -1.2 * size, 0, -2.1 * size)
  s.quadraticCurveTo(-1.5 * size, -1.2 * size, -1.5 * size, 0.3 * size)
  s.lineTo(-1.5 * size, 1.6 * size)
  s.closePath()
  return s
}

/* ------------------------------------------------------------------
   One small pest, built from simple shapes.
------------------------------------------------------------------- */
function Pest() {
  return (
    <group scale={0.9}>
      <mesh scale={[1, 0.6, 1.5]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <sphereGeometry args={[0.065, 8, 8]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
      {/* Legs */}
      <mesh rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.4, 0.015, 0.03]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
      <mesh rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.4, 0.015, 0.03]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.36, 0.015, 0.03]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.36, 0.015, 0.03]} />
        <meshStandardMaterial color={PEST} />
      </mesh>
    </group>
  )
}

const PEST_COUNT = 6

export default function ProtectionAnimation() {
  const shield = useRef<Group>(null)
  const ring = useRef<Mesh>(null)
  const pests = useRef<(Group | null)[]>([])

  // Build the shield layers once (not on every frame)
  const { outer, inner } = useMemo(() => {
    const extrude = (size: number, depth: number) =>
      new ExtrudeGeometry(createShieldShape(size), {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 2,
        curveSegments: 16,
      })
    return { outer: extrude(1.15, 0.12), inner: extrude(0.95, 0.06) }
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Shield: slow gentle sway
    if (shield.current) {
      shield.current.rotation.y = Math.sin(t * 0.6) * 0.12
    }

    // Protection ring pulses outward and fades
    if (ring.current) {
      const p = (t * 0.5) % 1
      ring.current.scale.setScalar(1 + p * 0.35)
      const material = ring.current.material as { opacity: number }
      material.opacity = 0.5 * (1 - p)
    }

    // Pests circle the house, and are pushed back by the shield's protection
    pests.current.forEach((pest, i) => {
      if (!pest) return
      const angle = t * 0.45 + (i * Math.PI * 2) / PEST_COUNT
      const radius = 3.7 + Math.sin(t * 1.3 + i) * 0.35
      pest.position.set(
        Math.cos(angle) * radius,
        1.1 + Math.sin(t * 1.6 + i * 1.7) * 0.35,
        Math.sin(angle) * radius * 0.7,
      )
      pest.rotation.y = -angle
    })
  })

  return (
    <group>
      {/* Shield standing behind the house */}
      <group ref={shield} position={[0, 2, -1.9]}>
        <mesh geometry={outer} position={[0, 0, -0.06]}>
          <meshStandardMaterial color={NAVY} />
        </mesh>
        <mesh geometry={inner} position={[0, 0, 0.07]}>
          <meshStandardMaterial color={GREEN} />
        </mesh>

        {/* White check mark */}
        <mesh position={[-0.28, -0.05, 0.2]} rotation={[0, 0, -0.8]}>
          <boxGeometry args={[0.18, 0.55, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.2, 0.18, 0.2]} rotation={[0, 0, 0.8]}>
          <boxGeometry args={[0.18, 1.05, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </group>

      {/* Pulsing protection ring on the ground */}
      <mesh ref={ring} position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.25, 3.4, 64]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.5} />
      </mesh>

      {/* Small pests circling outside the protected area */}
      {Array.from({ length: PEST_COUNT }, (_, i) => (
        <group
          key={i}
          ref={(el) => {
            pests.current[i] = el
          }}
        >
          <Pest />
        </group>
      ))}
    </group>
  )
}