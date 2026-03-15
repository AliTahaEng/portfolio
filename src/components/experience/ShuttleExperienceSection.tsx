// src/components/experience/ShuttleExperienceSection.tsx
import { useRef, useState, useEffect } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useAnimate,
} from 'framer-motion'
import type { Ref } from 'react'
import { GraduationCap } from 'lucide-react'
import { EXPERIENCE, EDUCATION } from '../../data/portfolio'
import { SpaceShuttle } from './SpaceShuttle'
import { WaypointDot } from './WaypointDot'
import { ExperienceCard } from './ExperienceCard'
import { Timeline } from './Timeline'
import { useInView } from '../../hooks/useInView'

// ─── Config ──────────────────────────────────────────────────────────────────

const ENTRY_CONFIG = [
  { accentColor: '#6366f1', accentRgb: '99,102,241',  side: 'left'  as const },
  { accentColor: '#22d3ee', accentRgb: '34,211,238',  side: 'right' as const },
  { accentColor: '#c084fc', accentRgb: '192,132,252', side: 'left'  as const },
]

const ENTRY_SKILLS: Record<string, string[]> = {
  'WE':          ['Python', 'ML'],
  'RMZTech':     ['Vue.js', 'CSS'],
  'Optimize AI': ['AutoGen', 'RAG', 'MLOps'],
}

const WAYPOINT_TOPS = ['20%', '38%', '56%']
const CARD_THRESHOLDS = [0.14, 0.44, 0.71] as const

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])
  return matches
}

// ─── Education block ─────────────────────────────────────────────────────────

function EducationBlock({ inView }: { inView: boolean }) {
  return (
    <div className="mt-16 px-6 max-w-2xl mx-auto">
      <motion.h3
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-lg font-bold text-white mb-8 flex items-center gap-2"
      >
        <span className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <GraduationCap size={16} />
        </span>
        Education
      </motion.h3>
      {EDUCATION.map((edu, i) => (
        <motion.div
          key={edu.school}
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          className="rounded-2xl border border-cyan-500/20 bg-[#0d0f2a] p-6 mb-4 hover:border-cyan-500/40 transition-colors duration-300"
        >
          <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
            <div>
              <h4 className="font-bold text-white text-sm leading-snug">{edu.degree}</h4>
              <p className="text-cyan-400 font-semibold text-sm mt-0.5">{edu.school}</p>
            </div>
            <span className="text-xs font-semibold text-slate-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full shrink-0">
              {edu.date}
            </span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              GPA {edu.gpa}
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">{edu.note}</p>
        </motion.div>
      ))}
    </div>
  )
}

// ─── Mobile fallback ─────────────────────────────────────────────────────────

function MobileFallback() {
  // useInView returns a callback ref — cast to Ref<HTMLDivElement>, not RefObject
  const { ref, inView } = useInView(0.1)
  const displayEntries = [...EXPERIENCE].reverse()
  return (
    <section id="experience" className="py-24 px-6">
      <div ref={ref as Ref<HTMLDivElement>} className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-teal-400 text-xs font-semibold tracking-widest uppercase mb-3">Background</p>
          <h2 className="text-4xl font-extrabold gradient-text">Experience & Education</h2>
        </div>
        <div className="mb-10">
          <h3 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-xs">💼</span>
            Work Experience
          </h3>
          <Timeline entries={displayEntries} inView={inView} />
        </div>
        <EducationBlock inView={inView} />
      </div>
    </section>
  )
}

// ─── Desktop shuttle scene — all hooks live here (no conditional hook calls) ──

function DesktopShuttleScene() {
  const sectionRef = useRef<HTMLDivElement>(null)
  // useAnimate() — no generic in FM v12; access .current as HTMLDivElement via assertion below
  const [stickyScope, animateShake] = useAnimate()
  const hasShaken = useRef(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Linear movement so all 3 waypoints are evenly spaced in time
  const shuttleTop = useTransform(scrollYProgress, (v) => `${10 + v * 63}vh`)

  const shuttleOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1])
  const flameOpacity   = useTransform(scrollYProgress, [0.88, 1.0], [1, 0.15])
  const flameScale     = useTransform(scrollYProgress, [0.88, 1.0], [1, 0.2])

  const [visibleCards, setVisibleCards] = useState([false, false, false])

  useMotionValueEvent(scrollYProgress, 'change', async (v) => {
    // One card at a time — each card disappears when the next threshold is crossed
    setVisibleCards([
      v >= CARD_THRESHOLDS[0] && v < CARD_THRESHOLDS[1],
      v >= CARD_THRESHOLDS[1] && v < CARD_THRESHOLDS[2],
      v >= CARD_THRESHOLDS[2],
    ])
    if (v >= 0.95 && !hasShaken.current && stickyScope.current) {
      hasShaken.current = true
      await animateShake(
        stickyScope.current as HTMLDivElement,
        { x: [0, 3, -3, 2, -1, 0] },
        { duration: 0.4, ease: 'easeOut' }
      )
    }
  })

  const displayEntries = [...EXPERIENCE].reverse()

  return (
    <>
      {/* 600vh scroll container — scoped ref for useScroll */}
      <section id="experience" ref={sectionRef} style={{ height: '600vh', position: 'relative' }}>

        {/* Sticky viewport */}
        <div
          ref={stickyScope}
          style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}
        >
          {/* Section header */}
          <div className="absolute top-8 left-0 right-0 text-center z-10 pointer-events-none">
            <p className="text-teal-400 text-xs font-semibold tracking-widest uppercase mb-2">Background</p>
            <h2 className="text-4xl font-extrabold gradient-text">Experience & Education</h2>
          </div>

          {/* Center flight path */}
          <div style={{
            position: 'absolute', left: '50%', top: '12%', bottom: '25%',
            width: 2, transform: 'translateX(-50%)',
            background: 'linear-gradient(to bottom, rgba(99,102,241,0.9), rgba(34,211,238,0.6), rgba(34,211,238,0.12))',
            boxShadow: '0 0 8px rgba(99,102,241,0.5)',
          }} />
          <div style={{
            position: 'absolute', left: '50%', top: '12%', bottom: '25%',
            width: 2, transform: 'translateX(-50%)', pointerEvents: 'none',
            backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 6px, rgba(255,255,255,0.07) 6px, rgba(255,255,255,0.07) 12px)',
          }} />

          {/* Waypoints + connector lines + cards */}
          {displayEntries.map((entry, i) => {
            const cfg = ENTRY_CONFIG[i]
            return (
              <div key={entry.company} style={{ position: 'absolute', top: WAYPOINT_TOPS[i], left: 0, right: 0 }}>

                <div style={{ position: 'absolute', left: '50%', transform: 'translate(-50%, -50%)' }}>
                  <WaypointDot color={cfg.accentColor} rgbColor={cfg.accentRgb} isVisible={visibleCards[i]} />
                </div>

                {/* Connector line: plain div handles translateY centering;
                    motion.div inside handles scaleX reveal (FM must own transform) */}
                {visibleCards[i] && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    transform: 'translateY(-50%)',    // plain div — FM does not touch this
                    ...(cfg.side === 'left'
                      ? { right: 'calc(50% + 10px)' }
                      : { left:  'calc(50% + 10px)' }),
                  }}>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      style={{
                        width: 80, height: 2,
                        background: cfg.accentColor, opacity: 0.5,
                        transformOrigin: cfg.side === 'left' ? 'right center' : 'left center',
                      }}
                    />
                  </div>
                )}

                <div style={{
                  position: 'absolute',
                  top: -90,
                  ...(cfg.side === 'left'
                    ? { left: '4%', right: '54%' }
                    : { left: '54%', right:  '4%' }),
                }}>
                  <ExperienceCard
                    entry={entry}
                    skills={ENTRY_SKILLS[entry.company] ?? []}
                    side={cfg.side}
                    accentColor={cfg.accentColor}
                    accentRgb={cfg.accentRgb}
                    isVisible={visibleCards[i]}
                  />
                </div>
              </div>
            )
          })}

          {/* Shuttle — plain div handles left:50% + translateX(-50%) centering.
              motion.div is inside it and only handles opacity (FM owns transform,
              so never put translateX/Y as plain strings on a motion element). */}
          <div style={{ position: 'absolute', left: '50%', top: 0, zIndex: 10,
                        transform: 'translateX(-50%)' }}>
            <motion.div style={{ position: 'relative', top: shuttleTop, opacity: shuttleOpacity }}>
              <SpaceShuttle flameOpacity={flameOpacity} flameScale={flameScale} />
            </motion.div>
          </div>

        </div>
      </section>

      {/* Education is OUTSIDE the 400vh section — does not inflate scroll range */}
      <div className="py-16">
        <EducationBlock inView={true} />
      </div>
    </>
  )
}

// ─── Public export ────────────────────────────────────────────────────────────

export function ShuttleExperienceSection() {
  // useMediaQuery is the only hook here — no conditional hook order issue
  const isMobile = useMediaQuery('(max-width: 768px)')
  return isMobile ? <MobileFallback /> : <DesktopShuttleScene />
}
