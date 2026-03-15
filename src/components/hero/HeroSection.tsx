import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { NeuralSphere } from './NeuralSphere'
import { FloatingNodes } from './FloatingNodes'
import { ParticleField } from './ParticleField'
import { HeroOverlay } from './HeroOverlay'

function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 4]} intensity={1.5} color="#6366f1" />
      <pointLight position={[-4, -2, -4]} intensity={0.8} color="#22d3ee" />
    </>
  )
}

function PostFX({ enabled }: { enabled: boolean }) {
  if (!enabled) return null
  return (
    <EffectComposer multisampling={0}>
      <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={0.7} mipmapBlur />
      <Vignette offset={0.3} darkness={0.7} />
    </EffectComposer>
  )
}

export function HeroSection() {
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const check = () => setMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
    >
      {/* Three.js Canvas */}
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        dpr={mobile ? [1, 1] : [1, 1.5]}
        gl={{ antialias: !mobile, alpha: true }}
        frameloop={mobile ? 'demand' : 'always'}
        style={{ position: 'absolute', inset: 0 }}
        aria-hidden="true"
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Lights />
        <Suspense fallback={null}>
          <NeuralSphere />
          <FloatingNodes />
          <ParticleField mobile={mobile} />
        </Suspense>
        <PostFX enabled={!mobile} />
      </Canvas>

      {/* Radial gradient overlay to blend canvas into page */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgba(6,8,26,0.85) 100%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(6,8,26,0.9))',
        }}
      />

      {/* HTML overlay */}
      <HeroOverlay />
    </section>
  )
}
