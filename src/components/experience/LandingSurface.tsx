// src/components/experience/LandingSurface.tsx
import { motion, MotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { useState } from 'react'

interface LandingSurfaceProps {
  scrollYProgress: MotionValue<number>
}

export function LandingSurface({ scrollYProgress }: LandingSurfaceProps) {
  const [dustVisible, setDustVisible] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v >= 0.92) setDustVisible(true)
  })

  // Animate arc opacity instead of border color (MotionValue → CSS color not supported)
  const arcOpacity = useTransform(scrollYProgress, [0.85, 1.0], [0.5, 1.0])

  return (
    <div
      style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 120, pointerEvents: 'none',
      }}
    >
      {/* Curved planet arc */}
      <motion.div
        style={{
          position: 'absolute', bottom: 0,
          left: '-15%', right: '-15%', height: 90,
          background: 'rgba(34,211,238,0.18)',
          borderTopLeftRadius: '50%',
          borderTopRightRadius: '50%',
          borderTop: '2px solid rgba(34,211,238,0.7)',
          opacity: arcOpacity,
        }}
      />

      {/* Landing pad bar */}
      <div
        style={{
          position: 'absolute', bottom: 22,
          left: '50%', transform: 'translateX(-50%)',
          width: 64, height: 4,
          background: 'rgba(34,211,238,0.7)',
          borderRadius: 2,
          boxShadow: '0 0 12px rgba(34,211,238,0.6)',
        }}
      />

      {/* Landing pad label */}
      <div
        style={{
          position: 'absolute', bottom: 8,
          left: '50%', transform: 'translateX(-50%)',
          fontSize: 9, color: '#22d3ee',
          letterSpacing: '0.2em', whiteSpace: 'nowrap',
          textShadow: '0 0 8px rgba(34,211,238,0.6)',
        }}
      >
        ▣ OPTIMIZE AI · LANDING PAD
      </div>

      {/* Left dust cloud */}
      <motion.div
        style={{
          position: 'absolute', bottom: 26,
          left: 'calc(50% - 52px)',
          width: 36, height: 12,
          background: 'rgba(34,211,238,0.22)',
          borderRadius: '50%',
          filter: 'blur(6px)',
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={dustVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
      />

      {/* Right dust cloud */}
      <motion.div
        style={{
          position: 'absolute', bottom: 26,
          right: 'calc(50% - 52px)',
          width: 36, height: 12,
          background: 'rgba(34,211,238,0.22)',
          borderRadius: '50%',
          filter: 'blur(6px)',
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={dustVisible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.06 }}
      />
    </div>
  )
}
