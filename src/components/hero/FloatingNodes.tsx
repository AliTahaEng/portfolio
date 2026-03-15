import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const NODES = [
  { label: 'RAG',   color: '#818cf8', speed: 0.4,  phase: 0,              rx: 3.8, ry: 0.8,  tiltX: Math.PI * 0.15,  tiltZ: 0             },
  { label: 'LLMs',  color: '#22d3ee', speed: 0.3,  phase: Math.PI/2,     rx: 3.4, ry: 1.2,  tiltX: -Math.PI * 0.2,  tiltZ: Math.PI*0.1   },
  { label: 'MLOps', color: '#c084fc', speed: 0.35, phase: Math.PI,       rx: 4.0, ry: -0.6, tiltX: Math.PI * 0.08,  tiltZ: -Math.PI*0.12 },
  { label: 'NLP',   color: '#2dd4bf', speed: 0.45, phase: Math.PI*1.5,   rx: 3.6, ry: 1.0,  tiltX: -Math.PI * 0.25, tiltZ: Math.PI*0.05  },
]

type NodeDef = typeof NODES[number]

function OrbitNode({ label, color, speed, phase, rx, ry, tiltX, tiltZ }: NodeDef) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!meshRef.current) return
    const angle = t * speed + phase
    const flatX = rx * Math.cos(angle)
    const flatZ = rx * Math.sin(angle)
    const bobY  = ry * Math.sin(t * 0.5)

    // Apply tilt by rotating the orbit plane
    const cosX = Math.cos(tiltX), sinX = Math.sin(tiltX)
    const cosZ = Math.cos(tiltZ), sinZ = Math.sin(tiltZ)

    // First rotate around X axis (tiltX)
    const x1 = flatX
    const y1 = bobY * cosX - flatZ * sinX
    const z1 = bobY * sinX + flatZ * cosX

    // Then rotate around Z axis (tiltZ)
    meshRef.current.position.x = x1 * cosZ - y1 * sinZ
    meshRef.current.position.y = x1 * sinZ + y1 * cosZ
    meshRef.current.position.z = z1
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.28, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
      {/* Glow halo */}
      <mesh>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} />
      </mesh>
      <Html center distanceFactor={6}>
        <div style={{
          color,
          fontSize: '10px',
          fontWeight: 800,
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          textShadow: `0 0 12px ${color}`,
          transform: 'translateY(-28px)',
          pointerEvents: 'none',
          fontFamily: 'Inter, sans-serif',
          background: 'rgba(6,8,26,0.7)',
          padding: '2px 6px',
          borderRadius: '4px',
          border: `1px solid ${color}66`,
        }}>
          {label}
        </div>
      </Html>
    </mesh>
  )
}

export function FloatingNodes() {
  return (
    <>
      {/* Static orbital path rings */}
      {NODES.map(({ label, color, rx, tiltX, tiltZ }) => (
        <mesh key={`ring-${label}`} rotation={[Math.PI / 2 + tiltX, 0, tiltZ]}>
          <torusGeometry args={[rx, 0.008, 6, 80]} />
          <meshBasicMaterial color={color} transparent opacity={0.12} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Orbiting nodes */}
      {NODES.map(node => (
        <OrbitNode key={node.label} {...node} />
      ))}
    </>
  )
}
