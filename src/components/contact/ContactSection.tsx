import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'
import { PERSON } from '../../data/portfolio'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

const LINKS = [
  {
    Icon: Mail,
    label: 'Email',
    value: PERSON.email,
    href: `mailto:${PERSON.email}`,
    color: '#22d3ee',
    glow: 'rgba(6,182,212,0.3)',
    desc: 'Best for project inquiries',
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: PERSON.phone,
    href: `tel:${PERSON.phone}`,
    color: '#34d399',
    glow: 'rgba(16,185,129,0.3)',
    desc: 'For direct conversation',
  },
  {
    Icon: Linkedin,
    label: 'LinkedIn',
    value: 'Ali Taha Ibrahim',
    href: PERSON.linkedin,
    color: '#818cf8',
    glow: 'rgba(99,102,241,0.3)',
    desc: 'Connect professionally',
  },
  {
    Icon: Github,
    label: 'GitHub',
    value: 'AliTahaEng',
    href: PERSON.github,
    color: '#c084fc',
    glow: 'rgba(192,132,252,0.3)',
    desc: 'See all my code',
  },
]

export function ContactSection() {
  const { ref, inView } = useInView(0.2)

  return (
    <section id="contact" className="py-24 px-6">
      <div ref={ref as unknown as React.RefObject<HTMLDivElement>} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-4xl font-extrabold gradient-text">Let's Work Together</h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            I'm currently open to new opportunities and interesting projects. Whether you have a question,
            a collaboration idea, or just want to say hi — my inbox is always open.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-slate-500 text-xs">
            <MapPin size={12} className="text-cyan-400" />
            <span>{PERSON.location}</span>
            {PERSON.available && (
              <span className="flex items-center gap-1 ml-3 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for hire
              </span>
            )}
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {LINKS.map(({ Icon, label, value, href, color, glow, desc }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="group space-glass-card scan-hover rounded-2xl border border-white/8 bg-[#0d0f2a] p-6 text-center flex flex-col items-center gap-3 hover:border-indigo-500/30 transition-all duration-300"
              style={{ '--glow': glow } as React.CSSProperties}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${color}18`,
                  border: `1px solid ${color}44`,
                  boxShadow: `0 0 0 0 ${glow}`,
                }}
              >
                <Icon size={24} style={{ color }} />
              </div>
              <div>
                <p className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors">
                  {label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{value}</p>
                <p className="text-xs text-slate-600 mt-1">{desc}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-slate-600 text-xs"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent mb-8" />
          Built with React · Three.js · Framer Motion · TailwindCSS &nbsp;·&nbsp; Ali Taha Ibrahim © 2026
        </motion.div>
      </div>
    </section>
  )
}
