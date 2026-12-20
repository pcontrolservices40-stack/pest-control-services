import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'

const GREEN = '#087A35'
const NAVY = '#092B55'
const LIME = '#55B52F'
const SKIN = '#F2C9A0'

interface TechnicianModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

const PARTICLE_COUNT = 7

export default function TechnicianModel({
  position = [0, 0, 0],
  rotation = [0, -1.1, 0], // turned to face the house
  scale = 1,
}: TechnicianModelProps) {
  const sprayArm = useRef<Group>(null)
  const particles = useRef<(Mesh | null)[]>([])

  // Each spray droplet gets its own sideways/upward drift and start time
  const drops = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        offset: i / PARTICLE_COUNT,
        dx: (Math.sin(i * 12.9898) * 0.5) * 0.35,
        dy: (Math.cos(i * 78.233) * 0.5) * 0.3,
      })),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Gentle sweeping motion of the spraying arm
    if (sprayArm.current) {
      sprayArm.current.rotation.y = Math.sin(t * 1.2) * 0.15
      sprayArm.current.rotation.x = Math.sin(t * 0.8) * 0.05
    }

    // Spray droplets travel forward from the nozzle, grow, then restart
    drops.forEach((drop, i) => {
      const mesh = particles.current[i]
      if (!mesh) return

      const progress = (t * 0.7 + drop.offset) % 1
      mesh.position.set(drop.dx * progress, 0.9 + drop.dy * progress, 1.05 + progress * 0.9)

      const size = 0.4 + progress * 0.9
      mesh.scale.setScalar(size)
      mesh.visible = progress > 0.02
    })
  })

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Legs */}
      <mesh position={[-0.12, 0.25, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.5, 12]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>
      <mesh position={[0.12, 0.25, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.5, 12]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>

      {/* Boots */}
      <mesh position={[-0.12, 0.04, 0.04]}>
        <boxGeometry args={[0.18, 0.08, 0.28]} />
        <meshStandardMaterial color="#1b1b1b" />
      </mesh>
      <mesh position={[0.12, 0.04, 0.04]}>
        <boxGeometry args={[0.18, 0.08, 0.28]} />
        <meshStandardMaterial color="#1b1b1b" />
      </mesh>

      {/* Torso (uniform) */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.52, 0.62, 0.3]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>
      {/* Green leaf-colour chest badge */}
      <mesh position={[0.12, 0.9, 0.16]}>
        <circleGeometry args={[0.06, 16]} />
        <meshStandardMaterial color={LIME} />
      </mesh>

      {/* Backpack sprayer tank */}
      <mesh position={[0, 0.82, -0.28]}>
        <boxGeometry args={[0.4, 0.52, 0.24]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>
      <mesh position={[0, 1.12, -0.28]}>
        <cylinderGeometry args={[0.07, 0.07, 0.08, 12]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.3, 0]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial color={SKIN} />
      </mesh>

      {/* Face mask */}
      <mesh position={[0, 1.25, 0.15]}>
        <boxGeometry args={[0.26, 0.14, 0.1]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>

      {/* Cap */}
      <mesh position={[0, 1.37, 0]}>
        <sphereGeometry args={[0.21, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>
      <mesh position={[0, 1.38, 0.2]}>
        <boxGeometry args={[0.28, 0.025, 0.16]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>

      {/* Left arm (resting) */}
      <mesh position={[-0.32, 0.78, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.5, 12]} />
        <meshStandardMaterial color={NAVY} />
      </mesh>
      <mesh position={[-0.32, 0.5, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color={LIME} />
      </mesh>

      {/* Right arm + spray wand + droplets (this group sweeps gently) */}
      <group ref={sprayArm}>
        {/* Arm reaching forward */}
        <mesh position={[0.3, 0.9, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.5, 12]} />
          <meshStandardMaterial color={NAVY} />
        </mesh>
        {/* Glove */}
        <mesh position={[0.3, 0.9, 0.5]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color={LIME} />
        </mesh>
        {/* Wand */}
        <mesh position={[0.3, 0.9, 0.78]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.6, 8]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        {/* Nozzle */}
        <mesh position={[0.3, 0.9, 1.1]}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshStandardMaterial color={NAVY} />
        </mesh>

        {/* Spray droplets */}
        <group position={[0.3, 0, 0]}>
          {drops.map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                particles.current[i] = el
              }}
              visible={false}
            >
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshStandardMaterial color="#BFE6FF" transparent opacity={0.85} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}