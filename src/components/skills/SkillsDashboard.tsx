// src/components/skills/SkillsDashboard.tsx
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Layers, Settings2, Code2, Globe, Database, ChevronDown } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Ref } from 'react'
import { SKILLS } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'

// ─── Types ────────────────────────────────────────────────────────────────────

type SkillEntry = typeof SKILLS[number]
type SubSkill = SkillEntry['sub'][number]

// ─── Category icon map ────────────────────────────────────────────────────────

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  ai:   Brain,
  fw:   Layers,
  ops:  Settings2,
  lang: Code2,
  web:  Globe,
  db:   Database,
}

// ─── Devicon class map ────────────────────────────────────────────────────────

const DEVICON_MAP: Record<string, string> = {
  'Python':      'devicon-python-plain',
  'TypeScript':  'devicon-typescript-plain',
  'JavaScript':  'devicon-javascript-plain',
  'HTML':        'devicon-html5-plain',
  'CSS':         'devicon-css3-plain',
  'Java':        'devicon-java-plain',
  'C':           'devicon-c-plain',
  'PyTorch':     'devicon-pytorch-plain',
  'React':       'devicon-react-original',
  'Next.js 14':  'devicon-nextjs-plain',
  'Vue.js':      'devicon-vuejs-plain',
  'Flask':       'devicon-flask-original',
  'FastAPI':     'devicon-fastapi-plain',
  'Node.js':     'devicon-nodejs-plain',
  'Express.js':  'devicon-express-original',
  'Expo':        'devicon-expo-original',
  'TailwindCSS': 'devicon-tailwindcss-plain',
  'Docker':      'devicon-docker-plain',
  'Git':         'devicon-git-plain',
  'Kafka':       'devicon-apachekafka-original',
  'Prometheus':  'devicon-prometheus-original',
  'Grafana':     'devicon-grafana-original',
  'PostgreSQL':  'devicon-postgresql-plain',
  'MySQL':       'devicon-mysql-plain',
  'Neo4j':       'devicon-neo4j-plain',
  'Supabase':    'devicon-supabase-plain',
  'Redis':       'devicon-redis-plain',
  'AWS S3':      'devicon-amazonwebservices-plain-wordmark',
}

// ─── Custom SVG icons for AI/abstract skills ──────────────────────────────────

function SkillSvg({ name, color }: { name: string; color: string }) {
  const s = { stroke: color, strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (name) {
    case 'Agentic Systems':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="6"  r="2.5" stroke={color} strokeWidth="1.4" />
          <circle cx="5"  cy="18" r="2"   stroke={color} strokeWidth="1.4" />
          <circle cx="19" cy="18" r="2"   stroke={color} strokeWidth="1.4" />
          <line x1="12" y1="8.5" x2="5"  y2="16" {...s} />
          <line x1="12" y1="8.5" x2="19" y2="16" {...s} />
        </svg>
      )
    case 'LangGraph':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="6"  cy="6"  r="2" stroke={color} strokeWidth="1.4" />
          <circle cx="18" cy="6"  r="2" stroke={color} strokeWidth="1.4" />
          <circle cx="12" cy="13" r="2.2" fill={color} />
          <circle cx="6"  cy="20" r="2" stroke={color} strokeWidth="1.4" />
          <circle cx="18" cy="20" r="2" stroke={color} strokeWidth="1.4" />
          <line x1="7"  y1="7"  x2="11" y2="11.5" {...s} />
          <line x1="17" y1="7"  x2="13" y2="11.5" {...s} />
          <line x1="11" y1="14.5" x2="7"  y2="18.5" {...s} />
          <line x1="13" y1="14.5" x2="17" y2="18.5" {...s} />
        </svg>
      )
    case 'LangChain':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <ellipse cx="8"  cy="12" rx="5" ry="3.5" stroke={color} strokeWidth="1.4" />
          <ellipse cx="16" cy="12" rx="5" ry="3.5" stroke={color} strokeWidth="1.4" />
        </svg>
      )
    case 'LangSmith':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="6" stroke={color} strokeWidth="1.4" />
          <line x1="15.5" y1="15.5" x2="20" y2="20" {...s} strokeWidth="1.6" />
          <circle cx="11" cy="11" r="2" fill={color} />
        </svg>
      )
    case 'Graph RAG':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="6"  cy="7"  r="1.7" fill={color} />
          <circle cx="18" cy="7"  r="1.7" stroke={color} strokeWidth="1.3" />
          <circle cx="12" cy="13" r="1.7" stroke={color} strokeWidth="1.3" />
          <circle cx="6"  cy="19" r="1.7" stroke={color} strokeWidth="1.3" />
          <circle cx="18" cy="19" r="1.7" fill={color} />
          <line x1="7" y1="8"  x2="11" y2="12" {...s} />
          <line x1="17" y1="8" x2="13" y2="12" {...s} />
          <line x1="11" y1="14" x2="7"  y2="18" {...s} />
          <line x1="13" y1="14" x2="17" y2="18" {...s} />
          <line x1="7" y1="7"  x2="17" y2="7"  {...s} opacity="0.5" />
        </svg>
      )
    case 'CRAG / Self-RAG':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M5 12a7 7 0 0114-1" stroke={color} strokeWidth="1.4" fill="none" />
          <path d="M19 12a7 7 0 01-14 1" stroke={color} strokeWidth="1.4" fill="none" />
          <polyline points="16,7 19,11 15,12" {...s} fill="none" />
          <polyline points="8,17 5,13 9,12"   {...s} fill="none" />
        </svg>
      )
    case 'Knowledge Graphs':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="2.5" fill={color} />
          <circle cx="4"  cy="6"  r="1.6" stroke={color} strokeWidth="1.3" />
          <circle cx="20" cy="6"  r="1.6" stroke={color} strokeWidth="1.3" />
          <circle cx="4"  cy="18" r="1.6" stroke={color} strokeWidth="1.3" />
          <circle cx="20" cy="18" r="1.6" stroke={color} strokeWidth="1.3" />
          <circle cx="12" cy="3"  r="1.4" stroke={color} strokeWidth="1.2" />
          <circle cx="12" cy="21" r="1.4" stroke={color} strokeWidth="1.2" />
          <line x1="6"  y1="7"  x2="10.2" y2="11" {...s} />
          <line x1="18" y1="7"  x2="13.8" y2="11" {...s} />
          <line x1="6"  y1="17" x2="10.2" y2="13" {...s} />
          <line x1="18" y1="17" x2="13.8" y2="13" {...s} />
          <line x1="12" y1="4.5" x2="12" y2="9.5" {...s} />
          <line x1="12" y1="14.5" x2="12" y2="19.5" {...s} />
        </svg>
      )
    case 'Hybrid Search':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="10" cy="10" r="5" stroke={color} strokeWidth="1.4" />
          <line x1="14" y1="14" x2="20" y2="20" {...s} strokeWidth="1.6" />
          <line x1="3"  y1="20" x2="9"  y2="14" {...s} opacity="0.6" />
        </svg>
      )
    case 'RAG':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="9" ry="4" stroke={color} strokeWidth="1.3" opacity="0.6" />
          <ellipse cx="12" cy="12" rx="9" ry="4" stroke={color} strokeWidth="1.3" opacity="0.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="4" stroke={color} strokeWidth="1.3" opacity="0.6" transform="rotate(120 12 12)" />
          <circle  cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      )
    case 'LLMs':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="10" width="14" height="11" rx="2" stroke={color} strokeWidth="1.4" />
          <path d="M8 10V7a4 4 0 018 0v3" stroke={color} strokeWidth="1.4" />
          <circle cx="12" cy="15.5" r="1.5" fill={color} />
        </svg>
      )
    case 'Deep Learning':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 4C8 4 5 7 5 10c0 2 1 3.5 2.5 4.5L8 21h8l.5-6.5C18 13.5 19 12 19 10c0-3-3-6-7-6z" stroke={color} strokeWidth="1.3" />
          <line x1="12" y1="10" x2="12" y2="14" stroke={color} strokeWidth="1.2" opacity="0.6" />
        </svg>
      )
    case 'Multi-Agent':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" fill={color} />
          <circle cx="12" cy="3"  r="2" stroke={color} strokeWidth="1.3" />
          <circle cx="12" cy="21" r="2" stroke={color} strokeWidth="1.3" />
          <circle cx="3"  cy="12" r="2" stroke={color} strokeWidth="1.3" />
          <circle cx="21" cy="12" r="2" stroke={color} strokeWidth="1.3" />
          <line x1="12" y1="5"  x2="12" y2="9"  stroke={color} strokeWidth="1.2" />
          <line x1="12" y1="15" x2="12" y2="19" stroke={color} strokeWidth="1.2" />
          <line x1="5"  y1="12" x2="9"  y2="12" stroke={color} strokeWidth="1.2" />
          <line x1="15" y1="12" x2="19" y2="12" stroke={color} strokeWidth="1.2" />
        </svg>
      )
    case 'NLP':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <line x1="3" y1="6"  x2="21" y2="6"  stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="3" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="3" y1="14" x2="13" y2="14" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="18" cy="17" r="3.5" stroke={color} strokeWidth="1.3" />
          <line x1="20.5" y1="19.5" x2="22" y2="21" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'Computer Vision':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth="1.4" />
          <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.3" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
        </svg>
      )
    case 'Prompt Engineering':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"
            stroke={color} strokeWidth="1.3" fill={`${color}20`} strokeLinejoin="round" />
        </svg>
      )
    case 'Transformers':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="2"  y="2"  width="9" height="9" rx="2" stroke={color} strokeWidth="1.4" />
          <rect x="13" y="2"  width="9" height="9" rx="2" stroke={color} strokeWidth="1.4" />
          <rect x="2"  y="13" width="9" height="9" rx="2" stroke={color} strokeWidth="1.4" />
          <rect x="13" y="13" width="9" height="9" rx="2" stroke={color} strokeWidth="1.4" opacity="0.5" />
        </svg>
      )
    case 'Semantic Kernel':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke={color} strokeWidth="1.4" fill={`${color}12`} />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      )
    case 'SentenceTransformers':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.3" />
          <path d="M16 8a6 6 0 010 8" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M14 6l2 2-2 2" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'AutoGen':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" fill={color} />
          <circle cx="12" cy="3"  r="1.8" stroke={color} strokeWidth="1.3" />
          <circle cx="12" cy="21" r="1.8" stroke={color} strokeWidth="1.3" />
          <circle cx="3"  cy="12" r="1.8" stroke={color} strokeWidth="1.3" />
          <circle cx="21" cy="12" r="1.8" stroke={color} strokeWidth="1.3" />
          <line x1="12" y1="4.8"  x2="12" y2="9"  stroke={color} strokeWidth="1.2" />
          <line x1="12" y1="15"   x2="12" y2="19.2" stroke={color} strokeWidth="1.2" />
          <line x1="4.8" y1="12"  x2="9"  y2="12" stroke={color} strokeWidth="1.2" />
          <line x1="15"  y1="12"  x2="19.2" y2="12" stroke={color} strokeWidth="1.2" />
        </svg>
      )
    case 'Whisper':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <line x1="3"  y1="12" x2="3"  y2="12" {...s} strokeWidth="1.6" />
          <line x1="6"  y1="9"  x2="6"  y2="15" {...s} strokeWidth="1.6" />
          <line x1="9"  y1="6"  x2="9"  y2="18" {...s} strokeWidth="1.6" />
          <line x1="12" y1="3"  x2="12" y2="21" {...s} strokeWidth="1.7" />
          <line x1="15" y1="6"  x2="15" y2="18" {...s} strokeWidth="1.6" />
          <line x1="18" y1="9"  x2="18" y2="15" {...s} strokeWidth="1.6" />
          <line x1="21" y1="11" x2="21" y2="13" {...s} strokeWidth="1.6" />
        </svg>
      )
    case 'Silero VAD':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="9" y="3"  width="6" height="12" rx="3" stroke={color} strokeWidth="1.4" />
          <path d="M5 11a7 7 0 0014 0" stroke={color} strokeWidth="1.4" fill="none" />
          <line x1="12" y1="18" x2="12" y2="21" {...s} strokeWidth="1.5" />
        </svg>
      )
    case 'MLflow':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.3" />
          <path d="M8 12l3 3 5-6" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      )
    case 'Triton':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 7l4 8 8 0 4-8z" stroke={color} strokeWidth="1.3" fill={`${color}10`} strokeLinejoin="round" />
          <line x1="12" y1="15" x2="12" y2="22" {...s} strokeWidth="1.5" />
          <path d="M9 22h6" {...s} strokeWidth="1.5" />
        </svg>
      )
    case 'Loki':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="3" rx="1" stroke={color} strokeWidth="1.3" />
          <rect x="3" y="10.5" width="18" height="3" rx="1" stroke={color} strokeWidth="1.3" />
          <rect x="3" y="16" width="14" height="3" rx="1" stroke={color} strokeWidth="1.3" />
        </svg>
      )
    case 'Tempo':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <line x1="3" y1="20" x2="3"  y2="14" {...s} strokeWidth="2" />
          <line x1="8" y1="20" x2="8"  y2="9"  {...s} strokeWidth="2" />
          <line x1="13" y1="20" x2="13" y2="4"  {...s} strokeWidth="2" />
          <line x1="18" y1="20" x2="18" y2="11" {...s} strokeWidth="2" />
        </svg>
      )
    case 'CI/CD':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M5 12a7 7 0 0112-5" stroke={color} strokeWidth="1.4" fill="none" />
          <polyline points="13,5 17,7 16,11" {...s} fill="none" />
          <path d="M19 12a7 7 0 01-12 5" stroke={color} strokeWidth="1.4" fill="none" />
          <polyline points="11,19 7,17 8,13" {...s} fill="none" />
        </svg>
      )
    case 'LanceDB':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l8 5-8 5-8-5z" stroke={color} strokeWidth="1.3" fill={`${color}20`} />
          <path d="M4 13l8 5 8-5" stroke={color} strokeWidth="1.3" fill="none" opacity="0.7" />
          <circle cx="12" cy="8" r="1.4" fill={color} />
        </svg>
      )
    case 'Deployment':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L6 20h4v2h4v-2h4z" stroke={color} strokeWidth="1.3" fill={`${color}15`} strokeLinejoin="round" />
          <line x1="9" y1="14" x2="15" y2="14" stroke={color} strokeWidth="1.2" />
        </svg>
      )
    case 'Model Versioning':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.4" />
          <line x1="12" y1="7"  x2="12" y2="12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="12" x2="16" y2="15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'Monitoring':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <polyline points="2,18 7,11 11,15 16,8 22,12" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="2" y1="21" x2="22" y2="21" stroke={color} strokeWidth="1.2" opacity="0.4" />
        </svg>
      )
    case 'ChromaDB':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke={color} strokeWidth="1.3" fill={`${color}12`} />
          <polygon points="12,2 21,7 12,12 3,7"  stroke={color} strokeWidth="1.1" fill={`${color}20`} />
        </svg>
      )
    case 'SQL':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6"  rx="8" ry="3"   stroke={color} strokeWidth="1.3" />
          <path d="M4 6v5c0 1.66 3.58 3 8 3s8-1.34 8-3V6"  stroke={color} strokeWidth="1.3" />
          <path d="M4 11v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" stroke={color} strokeWidth="1.3" />
        </svg>
      )
    case 'NoSQL':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="4"  width="20" height="4.5" rx="1.5" stroke={color} strokeWidth="1.3" />
          <rect x="2" y="10" width="20" height="4.5" rx="1.5" stroke={color} strokeWidth="1.3" />
          <rect x="2" y="16" width="13" height="4.5" rx="1.5" stroke={color} strokeWidth="1.3" />
        </svg>
      )
    default:
      return <span style={{ fontSize: 10, fontWeight: 700, color }}>{name[0]}</span>
  }
}

// ─── SkillIcon ────────────────────────────────────────────────────────────────

function SkillIcon({ name, isCore }: { name: string; isCore: boolean }) {
  const color = isCore ? '#a5b4fc' : '#818cf8'
  const deviconClass = DEVICON_MAP[name]
  if (deviconClass) {
    return <i className={deviconClass} style={{ fontSize: 15, color }} />
  }
  return <SkillSvg name={name} color={color} />
}

// ─── SkillRow ─────────────────────────────────────────────────────────────────

function SkillRow({ skill, inView }: { skill: SubSkill; inView: boolean }) {
  const isCore = 'core' in skill && skill.core === true
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!inView || !barRef.current) return
    const id = requestAnimationFrame(() => {
      if (barRef.current) barRef.current.style.width = `${skill.level}%`
    })
    return () => cancelAnimationFrame(id)
  }, [inView, skill.level])

  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0',
        borderBottom: '1px solid rgba(255,255,255,0.035)',
      }}
    >
      {/* Icon badge */}
      <div
        style={{
          width: 28, height: 28, borderRadius: 7, flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          transition: 'background 0.18s, border-color 0.18s',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.background = 'rgba(99,102,241,0.12)'
          el.style.borderColor = 'rgba(99,102,241,0.3)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.background = 'rgba(255,255,255,0.04)'
          el.style.borderColor = 'rgba(255,255,255,0.07)'
        }}
      >
        <SkillIcon name={skill.name} isCore={isCore} />
      </div>

      {/* Name */}
      <span style={{
        fontSize: 12,
        fontWeight: isCore ? 600 : 500,
        color: isCore ? '#c7d2fe' : '#94a3b8',
        width: 148, flexShrink: 0,
      }}>
        {skill.name}
      </span>

      {/* Bar track */}
      <div style={{
        flex: 1, height: 4, borderRadius: 3,
        background: 'rgba(255,255,255,0.05)',
        overflow: 'hidden',
      }}>
        <div
          ref={barRef}
          style={{
            width: 0,
            height: '100%', borderRadius: 3,
            background: isCore
              ? 'linear-gradient(90deg, #6366f1, #a5b4fc)'
              : 'linear-gradient(90deg, #4f46e5, #818cf8)',
            boxShadow: isCore
              ? '0 0 10px rgba(99,102,241,0.5)'
              : '0 0 8px rgba(99,102,241,0.35)',
            transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
      </div>
    </div>
  )
}

// ─── SidebarTab ───────────────────────────────────────────────────────────────

function SidebarTab({ skill, isActive, onSelect }: {
  skill: SkillEntry
  isActive: boolean
  onSelect: (id: string) => void
}) {
  const Icon = CATEGORY_ICONS[skill.id]
  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`panel-${skill.id}`}
      id={`tab-${skill.id}`}
      onClick={() => onSelect(skill.id)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '11px 14px', borderRadius: 10, cursor: 'pointer',
        border: isActive ? '1px solid rgba(99,102,241,0.28)' : '1px solid transparent',
        background: isActive ? 'rgba(99,102,241,0.14)' : 'transparent',
        position: 'relative', width: '100%', textAlign: 'left',
        transition: 'all 0.18s ease',
        outline: 'none',
      }}
      onMouseEnter={e => {
        if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'
      }}
      onMouseLeave={e => {
        if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
      }}
      onFocus={e => { e.currentTarget.style.outline = '2px solid #6366f1' }}
      onBlur={e => { e.currentTarget.style.outline = 'none' }}
    >
      {isActive && (
        <div style={{
          position: 'absolute', left: -5, top: '50%',
          transform: 'translateY(-50%)',
          width: 3, height: 20, borderRadius: 2, background: '#6366f1',
        }} />
      )}

      <div style={{
        width: 28, height: 28, borderRadius: 8, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: isActive ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
        border: isActive ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.07)',
        boxShadow: isActive ? '0 0 10px rgba(99,102,241,0.2)' : 'none',
        transition: 'all 0.18s',
      }}>
        {Icon && <Icon size={14} color="#818cf8" />}
      </div>

      <div>
        <div style={{
          fontSize: 11, fontWeight: 600,
          color: isActive ? '#a5b4fc' : '#64748b',
          transition: 'color 0.18s',
          whiteSpace: 'nowrap',
        }}>
          {skill.label}
        </div>
        <div style={{
          fontSize: 9, marginTop: 1,
          color: isActive ? '#6366f1' : '#334155',
        }}>
          {skill.sub.length} skills
        </div>
      </div>
    </button>
  )
}

// ─── DesktopDashboard ─────────────────────────────────────────────────────────

function DesktopDashboard({ activeTab, setActiveTab, activeSkill, inView }: {
  activeTab: string
  setActiveTab: (id: string) => void
  activeSkill: SkillEntry
  inView: boolean
}) {
  const Icon = CATEGORY_ICONS[activeSkill.id]

  function handleTabListKeyDown(e: React.KeyboardEvent) {
    const ids = SKILLS.map(s => s.id) as string[]
    const idx = ids.indexOf(activeTab)
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveTab(ids[(idx + 1) % ids.length])
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveTab(ids[(idx - 1 + ids.length) % ids.length])
    }
  }

  return (
    <div style={{ display: 'flex', gap: 0, minHeight: 400 }}>
      {/* Sidebar */}
      <div
        role="tablist"
        aria-label="Skill categories"
        onKeyDown={handleTabListKeyDown}
        style={{
          width: 160, flexShrink: 0,
          display: 'flex', flexDirection: 'column', gap: 2,
          paddingRight: 4,
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#334155',
          padding: '0 12px 12px',
        }}>
          Categories
        </div>
        {SKILLS.map(s => (
          <SidebarTab
            key={s.id}
            skill={s}
            isActive={s.id === activeTab}
            onSelect={setActiveTab}
          />
        ))}
      </div>

      {/* Panel */}
      <div style={{ flex: 1, paddingLeft: 36 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            id={`panel-${activeSkill.id}`}
            aria-labelledby={`tab-${activeSkill.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.15, ease: 'easeIn' } }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {/* Panel heading */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              marginBottom: 18, paddingBottom: 14,
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: 'rgba(99,102,241,0.15)',
                border: '1px solid rgba(99,102,241,0.3)',
                boxShadow: '0 0 14px rgba(99,102,241,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {Icon && <Icon size={17} color="#818cf8" />}
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>
                  {activeSkill.label}
                </h3>
                <p style={{ fontSize: 11, color: '#475569', marginTop: 1 }}>
                  {activeSkill.description}
                </p>
              </div>
            </div>

            {/* Skill rows */}
            {activeSkill.sub.map((skill, i) => (
              <div
                key={skill.name}
                style={i === activeSkill.sub.length - 1 ? { borderBottom: 'none' } : {}}
              >
                <SkillRow skill={skill} inView={inView} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

// ─── MobileAccordion ──────────────────────────────────────────────────────────

function MobileAccordion({ openAccordion, setOpenAccordion, inView }: {
  openAccordion: string
  setOpenAccordion: (id: string) => void
  inView: boolean
}) {
  return (
    <div>
      {SKILLS.map((skill) => {
        const isOpen = openAccordion === skill.id
        const Icon = CATEGORY_ICONS[skill.id]
        return (
          <div key={skill.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <button
              id={`accordion-header-${skill.id}`}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${skill.id}`}
              onClick={() => setOpenAccordion(isOpen ? '' : skill.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                width: '100%', padding: '12px 4px',
                background: 'transparent', border: 'none',
                cursor: 'pointer', textAlign: 'left', outline: 'none',
              }}
              onFocus={e => { e.currentTarget.style.outline = '2px solid #6366f1' }}
              onBlur={e => { e.currentTarget.style.outline = 'none' }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: isOpen ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
                border: isOpen ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.07)',
              }}>
                {Icon && <Icon size={14} color="#818cf8" />}
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: isOpen ? '#a5b4fc' : '#94a3b8', flex: 1 }}>
                {skill.label}
              </span>
              <span style={{ fontSize: 10, color: '#334155', marginRight: 6 }}>
                {skill.sub.length} skills
              </span>
              <ChevronDown
                size={14}
                color="#475569"
                style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}
              />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  id={`accordion-panel-${skill.id}`}
                  role="region"
                  aria-labelledby={`accordion-header-${skill.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  style={{ overflow: 'hidden', paddingLeft: 4, paddingBottom: 8 }}
                >
                  {skill.sub.map((s, i) => (
                    <div key={s.name} style={i === skill.sub.length - 1 ? { borderBottom: 'none' } : {}}>
                      <SkillRow skill={s} inView={inView} />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

// ─── SkillsDashboard ──────────────────────────────────────────────────────────

export function SkillsDashboard() {
  const [activeTab, setActiveTab] = useState<string>(SKILLS[0].id)
  const [openAccordion, setOpenAccordion] = useState<string>(SKILLS[0].id)
  const { ref, inView } = useInView(0.15)
  const activeSkill = (SKILLS.find(s => s.id === activeTab) ?? SKILLS[0]) as SkillEntry

  return (
    <div
      ref={ref as Ref<HTMLDivElement>}
      style={{ maxWidth: 860, margin: '0 auto' }}
    >
      <div className="hidden md:block">
        <DesktopDashboard
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeSkill={activeSkill}
          inView={inView}
        />
      </div>
      <div className="md:hidden">
        <MobileAccordion
          openAccordion={openAccordion}
          setOpenAccordion={setOpenAccordion}
          inView={inView}
        />
      </div>
    </div>
  )
}
