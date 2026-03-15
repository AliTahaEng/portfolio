import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { PUBLICATION } from '../../data/portfolio'
import { BookOpen, ExternalLink } from 'lucide-react'

export function PublicationSection() {
  const { ref, inView } = useInView(0.2)

  return (
    <section id="publication" className="py-24 px-6">
      <div ref={ref as unknown as React.RefObject<HTMLDivElement>} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-pink-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Research
          </p>
          <h2 className="text-4xl font-extrabold gradient-text">Publication</h2>
        </motion.div>

        <motion.a
          href={PUBLICATION.url}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="group space-glass-card relative block rounded-3xl border border-pink-500/20 bg-gradient-to-br from-pink-500/5 via-[#0d0f2a] to-indigo-500/5 p-8 md:p-10 hover:border-pink-500/40 transition-all duration-300"
          style={{ boxShadow: '0 0 60px rgba(236,72,153,0.06)' }}
        >
          {/* IEEE badge */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center">
              <BookOpen size={18} className="text-pink-400" />
            </div>
            <span className="text-pink-400 font-bold text-sm tracking-wider uppercase">
              {PUBLICATION.journal}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white leading-snug mb-5 group-hover:text-pink-200 transition-colors pr-8">
            {PUBLICATION.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400 leading-relaxed text-sm mb-6">
            {PUBLICATION.desc}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['NLP', 'Sentiment Analysis', 'Topic Modeling', 'Semi-Supervised Learning', 'Social Media'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium border border-pink-500/30 bg-pink-500/10 text-pink-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2 text-pink-400 font-semibold text-sm group-hover:gap-3 transition-all">
            <ExternalLink size={16} />
            View on IEEE Xplore
          </div>

          {/* Corner decoration */}
          <div className="absolute top-6 right-6">
            <ExternalLink size={18} className="text-slate-600 group-hover:text-pink-400 transition-colors" />
          </div>
        </motion.a>
      </div>
    </section>
  )
}
