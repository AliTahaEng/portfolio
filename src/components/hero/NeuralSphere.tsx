import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useSpring, animated } from '@react-spring/three'
import * as THREE from 'three'

const planetVertexShader = /* glsl */`
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const planetFragmentShader = /* glsl */`
  uniform float time;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vPosition;

  float hash(vec3 p) {
    p = fract(p * vec3(443.8975, 397.2973, 491.1871));
    p += dot(p.zxy, p.yxz + 19.19);
    return fract(p.x * p.y * p.z);
  }

  float noise(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }

  float fbm(vec3 p) { return 0.5*noise(p) + 0.25*noise(p*2.1) + 0.125*noise(p*4.3) + 0.0625*noise(p*8.7); }

  void main() {
    vec3 oceanColor = vec3(0.08, 0.15, 0.45);
    vec3 landColor  = vec3(0.15, 0.25, 0.60);
    vec3 cloudColor = vec3(0.75, 0.85, 1.0);

    vec3 p = vPosition * 1.2 + vec3(time * 0.04, 0.0, time * 0.02);
    float base = fbm(p);

    vec3 p2 = vPosition * 2.5 + vec3(-time * 0.07, time * 0.03, 0.0);
    float clouds = fbm(p2);

    vec3 surface = mix(oceanColor, landColor, smoothstep(0.42, 0.58, base));
    vec3 col = mix(surface, cloudColor, smoothstep(0.55, 0.72, clouds));

    gl_FragColor = vec4(col, 1.0);
  }
`

const atmosVertexShader = /* glsl */`
  varying vec3 vNormal;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const atmosFragmentShader = /* glsl */`
  varying vec3 vNormal;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 3.0);
    vec3 atmoColor = mix(vec3(0.1, 0.4, 0.8), vec3(0.0, 0.8, 1.0), fresnel);
    gl_FragColor = vec4(atmoColor, fresnel * 0.6);
  }
`

export function NeuralSphere() {
  const sphereRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  const planetMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: planetVertexShader,
    fragmentShader: planetFragmentShader,
    uniforms: {
      time: { value: 0 },
    },
  }), [])

  const atmosMaterial = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: atmosVertexShader,
    fragmentShader: atmosFragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  }), [])

  const [spring, api] = useSpring(() => ({
    scale: 1,
    config: { tension: 200, friction: 25 },
  }))

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.25
      sphereRef.current.rotation.x = Math.sin(t * 0.5) * 0.15
      ;(sphereRef.current.material as THREE.ShaderMaterial).uniforms.time.value = t
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.2
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.15
  })

  return (
    <group>
      {/* Planet surface */}
      <animated.mesh
        ref={sphereRef}
        scale={spring.scale}
        material={planetMaterial}
        onPointerEnter={() => api.start({ scale: 1.08 })}
        onPointerLeave={() => api.start({ scale: 1 })}
      >
        <sphereGeometry args={[2.0, 64, 64]} />
      </animated.mesh>

      {/* Atmosphere glow */}
      <mesh material={atmosMaterial}>
        <sphereGeometry args={[2.25, 32, 32]} />
      </mesh>

      {/* Ring 1 — indigo */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.012, 8, 100]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.35} />
      </mesh>

      {/* Ring 2 — cyan */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.3, 0]}>
        <torusGeometry args={[3.4, 0.010, 8, 100]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.30} />
      </mesh>
    </group>
  )
}
