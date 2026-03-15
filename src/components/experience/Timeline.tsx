import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

type TimelineEntry = {
  date: string
  role: string
  company: string
  location: string
  bullets: readonly string[]
}

export function Timeline({ entries, inView }: { entries: readonly TimelineEntry[]; inView: boolean }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px md:left-1/2"
        style={{
          background: 'linear-gradient(to bottom, rgba(99,102,241,0.8), rgba(34,211,238,0.5), transparent)',
          boxShadow: '0 0 8px rgba(99,102,241,0.4)',
        }}
      />

      <div className="space-y-12">
        {entries.map((entry, i) => {
          const isLeft = i % 2 === 0
          return (
            <motion.div
              key={`${entry.company}-${entry.date}`}
              initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              className={`relative flex gap-6 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Dot */}
              <div className="absolute left-4 top-6 -translate-x-1/2 md:left-1/2">
                <div className="pulse-ring w-3 h-3 rounded-full bg-indigo-400 border-2 border-[#06081a]" />
              </div>

              {/* Spacer for opposite side */}
              <div className="hidden md:block md:w-1/2" />

              {/* Card */}
              <div className={`ml-10 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
                <div className="space-glass-card rounded-2xl border border-white/8 bg-[#0d0f2a] p-6 hover:border-indigo-500/30 transition-colors duration-300">
                  <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                    <div>
                      <h3 className="font-bold text-white text-base">{entry.role}</h3>
                      <p className="text-indigo-400 font-semibold text-sm">{entry.company}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-semibold text-slate-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                        {entry.date}
                      </span>
                      <div className="flex items-center justify-end gap-1 mt-1.5 text-slate-500 text-xs">
                        <MapPin size={10} />
                        {entry.location}
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {entry.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-slate-400 text-sm leading-relaxed">
                        <span className="text-indigo-500 mt-1 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
