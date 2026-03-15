// src/components/experience/SpaceShuttle.tsx
import { motion, MotionValue } from 'framer-motion'

interface SpaceShuttleProps {
  flameOpacity: MotionValue<number>
  flameScale: MotionValue<number>
}

function Flame({ delay, opacity, scale }: {
  delay: string
  opacity: MotionValue<number>
  scale: MotionValue<number>
}) {
  return (
    // Outer motion.div: scroll-driven dim envelope
    <motion.div style={{ opacity, scaleY: scale, transformOrigin: 'top center' }}>
      {/* Inner div: CSS micro-flicker animation */}
      <div
        style={{
          width: 13,
          height: 32,
          background: 'linear-gradient(to bottom, #fde68a, #f97316, rgba(239,68,68,0))',
          borderRadius: '0 0 50% 50%',
          filter: 'blur(1.5px)',
          transformOrigin: 'top center',
          animation: `shuttleFlicker 0.12s ${delay} infinite alternate`,
        }}
      />
    </motion.div>
  )
}

export function SpaceShuttle({ flameOpacity, flameScale }: SpaceShuttleProps) {
  return (
    <div className="relative flex flex-col items-center" style={{ width: 90 }}>
      {/* SVG shuttle body */}
      <svg
        width="90"
        height="132"
        viewBox="0 0 60 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0 0 10px rgba(99,102,241,0.8))' }}
      >
        {/* Main fuselage */}
        <path
          d="M30 3 C22 3 16 12 16 22 L16 62 L30 68 L44 62 L44 22 C44 12 38 3 30 3Z"
          fill="#c8d4e8"
          stroke="#6366f1"
          strokeWidth="1.2"
        />
        {/* Nose highlight */}
        <path d="M30 3 C25 5 20 10 19 16 C22 12 30 9 30 9Z" fill="rgba(255,255,255,0.18)" />
        {/* Cockpit window */}
        <ellipse cx="30" cy="20" rx="7"   ry="8.5" fill="#1e3a5f" stroke="#22d3ee" strokeWidth="1.2" />
        <ellipse cx="30" cy="20" rx="4.5" ry="6"   fill="#0d2240" opacity="0.85" />
        {/* Window glint */}
        <ellipse cx="27.5" cy="17" rx="1.5" ry="2" fill="rgba(255,255,255,0.25)" />
        {/* Left delta wing */}
        <path d="M16 32 L3 56 L16 53 Z"  fill="#a0aec0" stroke="#6366f1" strokeWidth="0.8" />
        {/* Right delta wing */}
        <path d="M44 32 L57 56 L44 53 Z" fill="#a0aec0" stroke="#6366f1" strokeWidth="0.8" />
        {/* Wing highlights */}
        <path d="M16 32 L5 52"  stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path d="M44 32 L55 52" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        {/* Vertical stabilizer */}
        <path d="M27 60 L33 60 L33 72 L27 72 Z" fill="#94a3b8" stroke="#6366f1"  strokeWidth="0.7" />
        {/* Tail fin */}
        <path d="M30 58 L25 72 L35 72 Z" fill="#94a3b8" stroke="#5b6cf1" strokeWidth="0.7" />
        {/* Body stripe */}
        <rect x="18" y="38" width="24" height="3" fill="rgba(99,102,241,0.45)" rx="1.5" />
        {/* Left nozzle */}
        <ellipse cx="24" cy="68" rx="4.5" ry="3" fill="#1a1a2e" stroke="#475569" strokeWidth="0.8" />
        <ellipse cx="24" cy="68" rx="3"   ry="2" fill="#0f0f1e" />
        {/* Right nozzle */}
        <ellipse cx="36" cy="68" rx="4.5" ry="3" fill="#1a1a2e" stroke="#475569" strokeWidth="0.8" />
        <ellipse cx="36" cy="68" rx="3"   ry="2" fill="#0f0f1e" />
        {/* Body shadow line */}
        <path d="M26 6 C23 10 21 16 21 24 L21 52" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Thruster flames */}
      <div
        className="absolute flex gap-3"
        style={{ bottom: -26, left: '50%', transform: 'translateX(-50%)' }}
      >
        <Flame delay="0ms"   opacity={flameOpacity} scale={flameScale} />
        <Flame delay="60ms"  opacity={flameOpacity} scale={flameScale} />
      </div>
    </div>
  )
}
