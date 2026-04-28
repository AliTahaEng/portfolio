import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PERSON } from '../../data/portfolio'

const CHIPS = ['LangGraph', 'Graph RAG', 'Multi-Agent', 'MLOps', 'Next.js 14', 'Knowledge Graphs']

const chip = (i: number) => ({
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.9 + i * 0.08, duration: 0.4 } },
})

export function HeroOverlay() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 px-6">
      {/* Available badge — pinned to bottom-right corner, away from orbit rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="pointer-events-auto absolute bottom-16 right-8"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs font-semibold tracking-widest uppercase">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </span>
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center font-extrabold leading-tight mb-3"
        style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
      >
        <span className="gradient-text">{PERSON.name}</span>
      </motion.h1>

      {/* Title */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="text-indigo-300 font-medium tracking-widest uppercase text-sm mb-2 text-center"
      >
        {PERSON.title}
      </motion.p>

      {/* Location */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="flex items-center gap-1.5 text-slate-400 text-xs mb-7"
      >
        <MapPin size={12} className="text-cyan-400" />
        {PERSON.location}
      </motion.p>

      {/* Skill chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-xl">
        {CHIPS.map((chip_, i) => (
          <motion.span
            key={chip_}
            variants={chip(i)}
            initial="hidden"
            animate="visible"
            className="px-3 py-1 rounded-full text-xs font-semibold border border-indigo-500/40 bg-indigo-500/10 text-indigo-200 backdrop-blur-sm"
          >
            {chip_}
          </motion.span>
        ))}
      </div>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.35 }}
        className="pointer-events-auto flex flex-wrap gap-3 justify-center mb-8"
      >
        <button
          onClick={() => scrollTo('projects')}
          className="px-7 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:scale-105 hover:shadow-indigo-500/50 transition-all duration-200"
        >
          View Projects
        </button>
        <button
          onClick={() => scrollTo('contact')}
          className="px-7 py-3 rounded-xl border border-indigo-500/50 text-indigo-200 font-semibold text-sm backdrop-blur-sm hover:bg-indigo-500/10 hover:scale-105 transition-all duration-200"
        >
          Get in Touch
        </button>
      </motion.div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="pointer-events-auto flex gap-4"
      >
        {[
          { href: PERSON.github, Icon: Github, label: 'GitHub' },
          { href: PERSON.linkedin, Icon: Linkedin, label: 'LinkedIn' },
          { href: `mailto:${PERSON.email}`, Icon: Mail, label: 'Email' },
        ].map(({ href, Icon, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="p-2.5 rounded-full border border-slate-600/60 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/60 hover:bg-cyan-500/10 transition-all duration-200"
          >
            <Icon size={18} />
          </a>
        ))}
      </motion.div>

      {/* Scroll arrow */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.8 }}
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about"
        className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-indigo-400 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.button>
    </div>
  )
}
