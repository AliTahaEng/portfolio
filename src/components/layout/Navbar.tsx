import { useState, useEffect } from 'react'
import { PERSON } from '../../data/portfolio'

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-4"
      style={{
        background: scrolled ? 'rgba(6,8,26,0.95)' : 'rgba(6,8,26,0.6)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,102,241,0.35)',
        boxShadow: '0 1px 20px rgba(99,102,241,0.08)',
        transition: 'background 0.3s',
      }}
    >
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-indigo-600 focus:text-white focus:px-3 focus:py-1 focus:rounded text-sm">
        Skip to content
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="gradient-text font-black text-lg tracking-tight focus:outline-none"
        aria-label="Scroll to top"
      >
        {PERSON.name}
      </button>

      <ul className="hidden md:flex gap-8">
        {NAV_LINKS.map(link => (
          <li key={link.id}>
            <button
              onClick={() => scrollTo(link.id)}
              className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors duration-200 focus:outline-none"
              aria-label={`Navigate to ${link.label}`}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-slate-400 hover:text-white focus:outline-none"
        onClick={() => setMenuOpen(v => !v)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <div className="space-y-1.5">
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </div>
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden" style={{ background: 'rgba(6,8,26,0.98)', borderBottom: '1px solid rgba(99,102,241,0.2)' }}>
          <ul className="flex flex-col py-4 px-8 gap-4">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button
                  onClick={() => { scrollTo(link.id); setMenuOpen(false) }}
                  className="text-slate-300 hover:text-cyan-400 font-medium w-full text-left transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
