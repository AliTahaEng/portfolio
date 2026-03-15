import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 250

export function ParticleField({ mobile = false }: { mobile?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)
  const count = mobile ? 80 : COUNT

  const { positions, offsets } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const offsets = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 6 + Math.random() * 6
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      offsets[i * 3]     = Math.random() * Math.PI * 2
      offsets[i * 3 + 1] = Math.random() * Math.PI * 2
      offsets[i * 3 + 2] = Math.random() * Math.PI * 2
    }
    return { positions, offsets }
  }, [count])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.elapsedTime
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = positions[i * 3]     + Math.sin(t * 0.3 + offsets[i * 3])     * 0.15
      pos[i * 3 + 1] = positions[i * 3 + 1] + Math.sin(t * 0.3 + offsets[i * 3 + 1]) * 0.15
      pos[i * 3 + 2] = positions[i * 3 + 2] + Math.sin(t * 0.3 + offsets[i * 3 + 2]) * 0.15
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#818cf8" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}
