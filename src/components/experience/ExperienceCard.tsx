// src/components/experience/ExperienceCard.tsx
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface ExperienceCardProps {
  entry: {
    date: string
    role: string
    company: string
    location: string
    bullets: readonly string[]
  }
  skills: string[]
  side: 'left' | 'right'
  accentColor: string
  accentRgb: string
  isVisible: boolean
}

function CompanyIcon({ company, accentColor }: { company: string; accentColor: string }) {
  if (company === 'WE') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="6"  r="3"   stroke={accentColor} strokeWidth="1.5" />
        <circle cx="5"  cy="18" r="2.5" stroke={accentColor} strokeWidth="1.5" />
        <circle cx="19" cy="18" r="2.5" stroke={accentColor} strokeWidth="1.5" />
        <line x1="12" y1="9"    x2="5"  y2="15.5" stroke={accentColor} strokeWidth="1.2" opacity="0.8" />
        <line x1="12" y1="9"    x2="19" y2="15.5" stroke={accentColor} strokeWidth="1.2" opacity="0.8" />
        <line x1="5"  y1="20.5" x2="19" y2="20.5" stroke={accentColor} strokeWidth="1"   opacity="0.4" strokeDasharray="2 2" />
      </svg>
    )
  }
  if (company === 'RMZTech') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 5 L3 12 L8 19"   stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 5 L21 12 L16 19" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 3 L11 21"         stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    )
  }
  // Optimize AI
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z"
        fill={`rgba(192,132,252,0.25)`}
        stroke={accentColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M19 17 L19.8 19.5 L22 20.3 L19.8 21.1 L19 23.5 L18.2 21.1 L16 20.3 L18.2 19.5 Z"
        fill="none" stroke={accentColor} strokeWidth="0.9" strokeLinejoin="round" opacity="0.7" />
      <path d="M5 2 L5.6 4 L7.5 4.6 L5.6 5.2 L5 7.2 L4.4 5.2 L2.5 4.6 L4.4 4 Z"
        fill="none" stroke={accentColor} strokeWidth="0.8" strokeLinejoin="round" opacity="0.5" />
    </svg>
  )
}

export function ExperienceCard({
  entry, skills, side, accentColor, accentRgb, isVisible,
}: ExperienceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 20 })
  const boxShadow = useTransform(
    rotateY,
    [-12, 0, 12],
    [
      `8px 16px 48px rgba(${accentRgb},0.35)`,
      `4px 8px 32px rgba(${accentRgb},0.2)`,
      `-8px 16px 48px rgba(${accentRgb},0.35)`,
    ]
  )

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top  + rect.height / 2
    rawRotateY.set(((e.clientX - cx) / (rect.width  / 2)) * 12)
    rawRotateX.set(-((e.clientY - cy) / (rect.height / 2)) * 8)
  }

  function handleMouseLeave() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  const isActive = entry.company === 'Optimize AI'

  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -60 : 60 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: side === 'left' ? -60 : 60 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{ perspective: 800 }}
    >
      {/* Single style prop — merged */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          boxShadow,
          transformStyle: 'preserve-3d',
          width: 'clamp(180px, 100%, 260px)',
          background: `linear-gradient(135deg, rgba(${accentRgb},0.16) 0%, rgba(${accentRgb},0.05) 100%)`,
          border: `1px solid rgba(${accentRgb},0.45)`,
          borderRadius: 14,
          padding: '18px 16px 16px',
          position: 'relative',
          cursor: 'default',
          userSelect: 'none',
        }}
      >
        {/* Shimmer top edge */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 1,
            background: `linear-gradient(90deg, transparent, rgba(${accentRgb},0.7), transparent)`,
          }}
        />

        {/* Active badge */}
        {isActive && (
          <div
            style={{
              position: 'absolute', top: 12, right: 12,
              display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 9, fontWeight: 600,
              background: 'rgba(34,197,94,0.15)',
              border: '1px solid rgba(34,197,94,0.4)',
              color: '#4ade80',
              padding: '2px 8px',
              borderRadius: 20,
            }}
          >
            <span
              style={{
                display: 'inline-block', width: 6, height: 6,
                borderRadius: '50%', background: '#4ade80',
                boxShadow: '0 0 4px #4ade80',
                animation: 'pulseRing 1.5s ease-out infinite',
              }}
            />
            ACTIVE
          </div>
        )}

        {/* Icon badge */}
        <div
          style={{
            width: 44, height: 44, borderRadius: 12, marginBottom: 12,
            background: `rgba(${accentRgb},0.18)`,
            border: `1px solid rgba(${accentRgb},0.38)`,
            boxShadow: `0 4px 12px rgba(${accentRgb},0.28)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <CompanyIcon company={entry.company} accentColor={accentColor} />
        </div>

        {/* Date */}
        <div style={{ fontSize: 11, color: '#64748b', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
          {entry.date}
        </div>

        {/* Role */}
        <div style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 2 }}>
          {entry.role}
        </div>

        {/* Company + location */}
        <div style={{ fontSize: 12, fontWeight: 600, color: accentColor, marginBottom: 12 }}>
          {entry.company} · {entry.location}
        </div>

        {/* Separator */}
        <div style={{
          height: 1, marginBottom: 12,
          background: `linear-gradient(90deg, rgba(${accentRgb},0.45), transparent)`,
        }} />

        {/* Bullets */}
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', marginBottom: 12 }}>
          {entry.bullets.map((b) => (
            <li key={b} style={{ display: 'flex', gap: 8, fontSize: 10, color: '#94a3b8', lineHeight: 1.6, marginBottom: 4 }}>
              <span style={{ color: accentColor, flexShrink: 0, marginTop: 1 }}>▸</span>
              {b}
            </li>
          ))}
        </ul>

        {/* Skill chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {skills.map((s) => (
            <span
              key={s}
              style={{
                fontSize: 9, padding: '2px 8px', borderRadius: 20,
                background: `rgba(${accentRgb},0.14)`,
                border: `1px solid rgba(${accentRgb},0.32)`,
                color: accentColor,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
