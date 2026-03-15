// src/components/experience/WaypointDot.tsx
import { motion } from 'framer-motion'

interface WaypointDotProps {
  color: string       // e.g. '#6366f1'
  rgbColor: string    // e.g. '99,102,241'
  isVisible: boolean
}

export function WaypointDot({ color, rgbColor, isVisible }: WaypointDotProps) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 20, height: 20 }}>
      {/* Pulse ring — no inline opacity; keyframe controls it fully */}
      {isVisible && (
        <div
          className="absolute rounded-full"
          style={{
            width: 20,
            height: 20,
            border: `1.5px solid ${color}`,
            animation: 'waypointPulse 1.8s ease-out infinite',
            // opacity intentionally omitted — waypointPulse keyframe owns it (0.7 → 0)
          }}
        />
      )}
      {/* Core dot */}
      <motion.div
        className="rounded-full"
        style={{
          width: 12,
          height: 12,
          background: color,
          boxShadow: `0 0 10px ${color}, 0 0 20px rgba(${rgbColor},0.4)`,
        }}
        initial={{ scale: 0 }}
        animate={isVisible ? { scale: 1 } : { scale: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    </div>
  )
}
