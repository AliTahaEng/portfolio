import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { CERTIFICATIONS } from '../../data/portfolio'
import { ExternalLink } from 'lucide-react'

export function CertificationsSection() {
  const { ref, inView } = useInView(0.15)

  return (
    <section id="certifications" className="py-24 px-6">
      <div ref={ref as unknown as React.RefObject<HTMLDivElement>} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Learning
          </p>
          <h2 className="text-4xl font-extrabold gradient-text">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.a
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group space-glass-card scan-hover rounded-2xl border border-white/8 bg-[#0d0f2a] p-6 flex gap-4 items-start hover:border-yellow-500/30 hover:bg-yellow-500/5 transition-all duration-300"
            >
              <span className="text-3xl leading-none shrink-0">{cert.icon}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white text-sm leading-snug group-hover:text-yellow-300 transition-colors mb-1 pr-4">
                  {cert.name}
                </h3>
                <p className="text-slate-500 text-xs">{cert.org}</p>
              </div>
              <ExternalLink
                size={14}
                className="text-slate-600 group-hover:text-yellow-400 transition-colors shrink-0 mt-0.5"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
