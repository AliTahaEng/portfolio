import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { useCountUp } from '../../hooks/useScrollAnimation'
import { PERSON } from '../../data/portfolio'
import { BrainCircuit, Layers, Cpu } from 'lucide-react'

const STATS = [
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 13, suffix: '+', label: 'Microservices Shipped' },
  { value: 9, suffix: '+', label: 'Production Projects' },
  { value: 1, suffix: '', label: 'IEEE Publication' },
]

function StatCard({ value, suffix, label, inView }: typeof STATS[number] & { inView: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  useCountUp(ref, value, inView)

  return (
    <div className="text-center p-4">
      <div className="text-3xl font-extrabold gradient-text mb-1">
        <span ref={ref}>0</span>{suffix}
      </div>
      <div className="text-xs text-slate-400 font-medium tracking-wider uppercase">{label}</div>
    </div>
  )
}

const HIGHLIGHTS = [
  { Icon: BrainCircuit, color: '#818cf8', title: 'LangGraph Multi-Agent Systems', desc: '13-node agent graphs with conditional routing, CRAG / Self-RAG retry loops, human-in-the-loop interrupts, and parallel execution branches across LangGraph and AutoGen.' },
  { Icon: Layers, color: '#22d3ee', title: 'Graph RAG & Knowledge Graphs', desc: 'Neo4j-backed retrieval combining hybrid BM25 + BGE-M3 dense search with cross-encoder reranking via Reciprocal Rank Fusion — citation-backed answers in regulated domains.' },
  { Icon: Cpu, color: '#c084fc', title: 'Production MLOps & Observability', desc: 'End-to-end pipelines on MLflow + Triton + Kafka, with a unified Prometheus / Grafana / Loki / Tempo stack across 13+ microservices and immutable PostgreSQL audit trails.' },
]

export function AboutSection() {
  const { ref, inView } = useInView(0.2)

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div
        ref={ref as unknown as React.RefObject<HTMLDivElement>}
      >
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-xs font-semibold tracking-widest uppercase mb-3">About Me</p>
          <h2 className="text-4xl font-extrabold gradient-text">The Engineer Behind the Code</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio + stats */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-glass-card rounded-2xl border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-sm p-8 mb-6">
              <p className="text-slate-300 leading-relaxed text-base">
                {PERSON.bio}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="space-glass-card scan-hover rounded-xl border border-indigo-500/20 bg-[#0d0f2a]">
                  <StatCard {...s} inView={inView} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — highlight cards */}
          <div className="flex flex-col gap-4">
            {HIGHLIGHTS.map(({ Icon, color, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 32 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                className="space-glass-card group rounded-2xl border border-white/5 bg-[#0d0f2a] p-6 flex gap-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all duration-300"
              >
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}1a`, border: `1px solid ${color}33` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
