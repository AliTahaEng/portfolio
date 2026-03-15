import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { SkillsDashboard } from './SkillsDashboard'
import type { Ref } from 'react'

export function SkillsSection() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="skills" className="py-24 px-6">
      <div ref={ref as Ref<HTMLDivElement>} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Technical Skills
          </p>
          <h2 className="text-4xl font-extrabold gradient-text">Skills & Expertise</h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm">
            Click a category to explore the technologies within
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SkillsDashboard />
        </motion.div>
      </div>
    </section>
  )
}
