import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { PROJECTS } from '../../data/portfolio'
import { ProjectCard } from './ProjectCard'

export function ProjectsSection() {
  const { ref, inView } = useInView(0.1)

  return (
    <section id="projects" className="py-24 px-6">
      <div ref={ref as unknown as React.RefObject<HTMLDivElement>} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Portfolio
          </p>
          <h2 className="text-4xl font-extrabold gradient-text">Projects</h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm">
            Production-grade AI systems and full-stack applications — each one solving real-world problems.
          </p>
        </motion.div>

        <div
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={project.featured ? 'md:col-span-2 xl:col-span-1' : ''}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
