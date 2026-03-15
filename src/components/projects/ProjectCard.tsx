import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, ExternalLink, Star } from 'lucide-react'

type Project = {
  id: number
  num: string
  featured: boolean
  name: string
  desc: string
  tech: readonly string[]
  github: string | null
}

const TECH_COLORS: Record<string, string> = {
  Python: '#3b82f6',
  FastAPI: '#22d3ee',
  AutoGen: '#818cf8',
  'Azure OpenAI': '#60a5fa',
  React: '#38bdf8',
  TypeScript: '#60a5fa',
  PostgreSQL: '#a78bfa',
  Redis: '#f87171',
  Docker: '#22d3ee',
  WebSocket: '#34d399',
  Twilio: '#f59e0b',
  'Node.js': '#4ade80',
  'Express.js': '#a3e635',
  PyTorch: '#fb923c',
  'Google Gemini': '#4ade80',
  ChromaDB: '#c084fc',
  Flask: '#94a3b8',
  Vue: '#34d399',
  Whisper: '#e2e8f0',
}

function getTechColor(tech: string) {
  return TECH_COLORS[tech] ?? '#818cf8'
}

export function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 20 })
  const springY = useSpring(y, { stiffness: 200, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl border p-6 flex flex-col gap-4 group cursor-default scan-hover
        ${project.featured
          ? 'space-glass-card border-indigo-500/40 bg-gradient-to-br from-indigo-500/10 to-cyan-500/5'
          : 'space-glass-card border-white/8 bg-[#0d0f2a] hover:border-indigo-500/30'
        }
      `}
    >
      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40">
          <Star size={10} className="text-indigo-400 fill-indigo-400" />
          <span className="text-indigo-300 text-[10px] font-bold tracking-wider uppercase">Featured</span>
        </div>
      )}

      {/* Number */}
      <span className="text-5xl font-black text-indigo-500/20 leading-none select-none">
        {project.num}
      </span>

      {/* Name */}
      <h3 className="font-bold text-lg text-white leading-snug group-hover:text-indigo-300 transition-colors pr-16">
        {project.name}
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed flex-1">
        {project.desc}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 rounded-full text-[11px] font-medium border"
            style={{
              borderColor: `${getTechColor(t)}44`,
              background: `${getTechColor(t)}14`,
              color: getTechColor(t),
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-auto pt-2">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-indigo-500/30 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/15 hover:border-indigo-500/60 transition-all"
          >
            <Github size={14} />
            GitHub
          </a>
        )}
        <a
          href="#contact"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-slate-400 text-xs font-semibold hover:text-indigo-300 transition-colors"
        >
          <ExternalLink size={14} />
          Details
        </a>
      </div>
    </motion.div>
  )
}
