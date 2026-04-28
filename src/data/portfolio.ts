// ─── Person ────────────────────────────────────────────────────────────────
export const PERSON = {
  name: 'Ali Taha Ibrahim',
  title: 'AI Engineer · Full-Stack · MLOps · Multi-Agent Systems',
  email: 'alitahaibrahim515@gmail.com',
  phone: '+201080929617',
  linkedin: 'https://www.linkedin.com/in/ali-taha-5841b2285/',
  github: 'https://github.com/AliTahaEng',
  resume: 'https://portfolio-ten-mauve-59.vercel.app/',
  location: 'Alexandria, Egypt',
  available: true,
  bio: 'AI Engineer with 2+ years shipping production-grade agentic systems and MLOps platforms across medical, industrial and conversational domains. Specialized in advanced RAG architectures (Graph RAG, CRAG, Self-RAG) and LangGraph-orchestrated multi-agent workflows backed by Neo4j knowledge graphs and event-driven Kafka pipelines. Equally fluent across the full stack — delivering Next.js 14, Expo React Native and FastAPI systems end-to-end with full observability.',
}

// ─── Projects ──────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 1, num: '01', featured: true,
    name: 'MAIS — Medical Autonomous Intelligence System',
    desc: 'A clinical decision-support platform with knowledge-graph reasoning, hybrid retrieval and tiered safety controls. 13-node LangGraph agent graph with CRAG/Self-RAG loops, hybrid BM25 + BGE-M3 + cross-encoder retrieval over a Neo4j medical knowledge graph, and a 3-tier safety classifier with immutable audit trail.',
    tech: ['LangGraph', 'Anthropic Claude', 'FastAPI', 'Next.js 14', 'Neo4j', 'LanceDB', 'PostgreSQL', 'BGE-M3', 'Cross-Encoder', 'Tavily', 'Docker', 'LangSmith', 'FHIR R4'],
    github: 'https://github.com/AliTahaEng/LangGraph',
  },
  {
    id: 2, num: '02', featured: true,
    name: 'FactoryMind — Industrial Defect Detection MLOps Platform',
    desc: 'Production-grade industrial inspection platform streaming live camera feeds through a 3-model CV ensemble (YOLOv8 + ViT + EfficientAD) across 13 microservices. Event-driven Kafka pipeline (Avro / Schema Registry), MLflow registry on S3 / LocalStack, full Prometheus / Grafana / Loki / Tempo observability stack.',
    tech: ['YOLOv8', 'ViT', 'EfficientAD', 'Kafka', 'Avro', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'MLflow', 'Prometheus', 'Grafana', 'Next.js 14', 'Triton', 'Docker'],
    github: 'https://github.com/AliTahaEng/factorymind',
  },
  {
    id: 3, num: '03', featured: true,
    name: 'Tutor Marketplace — Production Full-Stack Platform',
    desc: 'Multi-platform tutor marketplace for Qatar — Turborepo monorepo with Next.js 14 web/admin apps and Expo React Native mobile. Server-enforced 6-state booking machine via Deno Edge Function, full Stripe Connect lifecycle (manual-capture, 85/15 split, policy-based refunds), and enterprise patterns: circuit breaker, idempotency keys, immutable audit trail, Sentry monitoring, Upstash Redis rate-limiting.',
    tech: ['Next.js 14', 'Expo', 'TypeScript', 'Supabase', 'Deno', 'Stripe', 'PostgreSQL', 'TailwindCSS', 'Turborepo', 'Sentry', 'Upstash', 'Vitest'],
    github: 'https://github.com/AliTahaEng/tutor-marketplace',
  },
  {
    id: 4, num: '04', featured: false,
    name: 'Real-Time Speech-to-Speech Conversational AI',
    desc: 'Full STT → LLM → TTS streaming voice platform deployed as an intelligent restaurant receptionist over web (WebSocket) and phone (Twilio). Whisper large-v3 on Triton, Silero VAD with AGC and barge-in detection, AutoGen multi-agent orchestration, pluggable TTS layer (Kokoro, Qwen3-TTS) with sentence-level streaming.',
    tech: ['Python', 'FastAPI', 'WebSocket', 'Twilio', 'AutoGen', 'Azure OpenAI', 'Whisper', 'Silero VAD', 'PyTorch', 'Web Audio API', 'Docker'],
    github: 'https://github.com/AliTahaEng/Speech-To-Speech',
  },
  {
    id: 5, num: '05', featured: false,
    name: 'Multi-Agent AI Platform (SuperHero)',
    desc: 'Full-stack AI orchestration where users describe a task and 8 specialized agents autonomously execute it end-to-end. LLM intent classification, real-time WebSocket streaming, document generation, multimodal file attachments, and live code execution.',
    tech: ['Python', 'FastAPI', 'AutoGen', 'Azure OpenAI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    github: 'https://github.com/AliTahaEng/AI-Platform',
  },
  {
    id: 6, num: '06', featured: false,
    name: 'WhatsApp Multi-Agent AI Chatbot',
    desc: 'Dual-layer architecture — Node.js drives WhatsApp via whatsapp-web.js over an STDIO bridge; Python AutoGen hosts 4 specialized agents (Customer Support, Tech Support, Research, Scheduler). Full admin-control surface via WhatsApp commands plus an Express.js dashboard with real-time analytics.',
    tech: ['Node.js', 'Python', 'AutoGen', 'Azure OpenAI', 'WhatsApp Web.js', 'Express.js', 'PostgreSQL', 'SQLite'],
    github: 'https://github.com/AliTahaEng/WhatsApp-Chatbot',
  },
  {
    id: 7, num: '07', featured: false,
    name: 'AI Chatbot System with RAG',
    desc: 'Full-stack chatbot with React + Flask. Document ingestion for PDF, DOCX, TXT, images. SentenceTransformers embeddings on ChromaDB, Google Gemini API, real-time usage statistics dashboard.',
    tech: ['React', 'Flask', 'ChromaDB', 'SentenceTransformers', 'Google Gemini'],
    github: 'https://github.com/AliTahaEng/AI-Chatbot-System-with-RAG',
  },
  {
    id: 8, num: '08', featured: false,
    name: 'Deepfake Audio Detection',
    desc: 'Graduation project — text-to-speech data augmentation + deep learning models classifying real versus synthetic audio with high accuracy using wav2vec and CNNs.',
    tech: ['PyTorch', 'wav2vec', 'CNNs', 'Python'],
    github: 'https://github.com/Mohamed-Emad1/Graduation-Project-CCE-2025',
  },
  {
    id: 9, num: '09', featured: false,
    name: 'Face Detection & Recognition System',
    desc: 'AI models for accurate face detection and recognition using computer vision techniques. Robust performance across diverse lighting conditions and facial orientations.',
    tech: ['Computer Vision', 'PyTorch', 'OpenCV', 'Python'],
    github: null,
  },
] as const

// ─── Skills ────────────────────────────────────────────────────────────────
export const SKILLS = [
  {
    id: 'ai', label: 'ML & AI', color: '#818cf8', glowColor: 'rgba(99,102,241,0.6)',
    description: 'Agentic systems, advanced RAG architectures, and intelligent applications',
    sub: [
      { name: 'Agentic Systems',    level: 94, core: true as const },
      { name: 'Multi-Agent',        level: 92, core: true as const },
      { name: 'Graph RAG',          level: 90, core: true as const },
      { name: 'CRAG / Self-RAG',    level: 88 },
      { name: 'Knowledge Graphs',   level: 86 },
      { name: 'Hybrid Search',      level: 86 },
      { name: 'LLMs',               level: 90 },
      { name: 'Prompt Engineering', level: 88 },
      { name: 'NLP',                level: 84 },
      { name: 'Computer Vision',    level: 80 },
    ],
    pos: { top: '12%', left: '14%' },
  },
  {
    id: 'fw', label: 'Frameworks', color: '#22d3ee', glowColor: 'rgba(6,182,212,0.6)',
    description: 'AI / ML libraries, agent orchestration, and inference frameworks',
    sub: [
      { name: 'LangGraph',            level: 92, core: true as const },
      { name: 'LangChain',            level: 90, core: true as const },
      { name: 'AutoGen',              level: 90, core: true as const },
      { name: 'LangSmith',            level: 84 },
      { name: 'Semantic Kernel',      level: 80 },
      { name: 'Transformers',         level: 86 },
      { name: 'PyTorch',              level: 84 },
      { name: 'SentenceTransformers', level: 82 },
      { name: 'Whisper',              level: 84 },
      { name: 'Silero VAD',           level: 80 },
    ],
    pos: { top: '12%', right: '14%' },
  },
  {
    id: 'ops', label: 'MLOps', color: '#c084fc', glowColor: 'rgba(168,85,247,0.5)',
    description: 'Deployment, observability, and event-driven model lifecycle',
    sub: [
      { name: 'Docker',     level: 92, core: true as const },
      { name: 'Triton',     level: 84, core: true as const },
      { name: 'MLflow',     level: 86, core: true as const },
      { name: 'Kafka',      level: 84 },
      { name: 'Prometheus', level: 82 },
      { name: 'Grafana',    level: 82 },
      { name: 'Loki',       level: 78 },
      { name: 'Tempo',      level: 76 },
      { name: 'CI/CD',      level: 84 },
      { name: 'Git',        level: 92 },
    ],
    pos: { bottom: '18%', left: '8%' },
  },
  {
    id: 'lang', label: 'Languages', color: '#fbbf24', glowColor: 'rgba(245,158,11,0.5)',
    description: 'Programming and scripting languages',
    sub: [
      { name: 'Python',     level: 95, core: true as const },
      { name: 'TypeScript', level: 86, core: true as const },
      { name: 'JavaScript', level: 84 },
      { name: 'HTML',       level: 82 },
      { name: 'CSS',        level: 78 },
      { name: 'Java',       level: 68 },
      { name: 'C',          level: 65 },
    ],
    pos: { bottom: '18%', right: '8%' },
  },
  {
    id: 'web', label: 'Web & Mobile', color: '#2dd4bf', glowColor: 'rgba(20,184,166,0.5)',
    description: 'Full-stack web frameworks, mobile, and backend services',
    sub: [
      { name: 'Next.js 14', level: 90, core: true as const },
      { name: 'React',      level: 88, core: true as const },
      { name: 'FastAPI',    level: 92, core: true as const },
      { name: 'Expo',       level: 82 },
      { name: 'Flask',      level: 84 },
      { name: 'Node.js',    level: 84 },
      { name: 'Express.js', level: 82 },
      { name: 'Vue.js',     level: 75 },
      { name: 'TailwindCSS',level: 86 },
    ],
    pos: { bottom: '6%', left: '30%' },
  },
  {
    id: 'db', label: 'Data & Cloud', color: '#fca5a5', glowColor: 'rgba(239,68,68,0.4)',
    description: 'Knowledge graphs, vector stores, relational and NoSQL databases',
    sub: [
      { name: 'Neo4j',      level: 86, core: true as const },
      { name: 'PostgreSQL', level: 90, core: true as const },
      { name: 'ChromaDB',   level: 86, core: true as const },
      { name: 'LanceDB',    level: 82 },
      { name: 'Supabase',   level: 84 },
      { name: 'Redis',      level: 84 },
      { name: 'AWS S3',     level: 80 },
      { name: 'MySQL',      level: 78 },
      { name: 'SQL',        level: 86 },
    ],
    pos: { bottom: '6%', right: '30%' },
  },
] as const

// ─── Experience ─────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    date: 'Aug 2024 – Present',
    role: 'AI Engineer',
    company: 'Optimize AI',
    location: 'Doha, Qatar',
    bullets: [
      'Architected agentic and multi-agent systems with LangGraph and AutoGen — 8+ specialized agents, conditional routing, retry loops, and human-in-the-loop interrupts',
      'Designed Graph RAG pipelines combining Neo4j traversal, hybrid BM25 + BGE-M3 retrieval, and Self-RAG / CRAG quality loops for citation-backed answers',
      'Built end-to-end MLOps with MLflow, Triton, and a unified Prometheus / Grafana / Loki / Tempo observability stack across 13+ microservices',
      'Engineered real-time Speech-to-Speech platforms with full STT → LLM → TTS streaming, barge-in detection, and Twilio telephony integration',
    ],
  },
  {
    date: 'Aug 2023 – Oct 2023',
    role: 'Front-End Developer Intern',
    company: 'RMZTech',
    location: 'Egypt',
    bullets: [
      'Built and deployed a responsive multi-page website using Vue.js framework',
      'Optimized front-end performance and code maintainability following industry best practices',
    ],
  },
  {
    date: 'May 2023 – Aug 2023',
    role: 'AI Intern',
    company: 'WE',
    location: 'Egypt',
    bullets: [
      'Contributed to production-oriented ML pipelines for telecom-scale datasets',
      'Hands-on data preprocessing, model training, and evaluation across NLP and CV tasks',
    ],
  },
] as const

// ─── Education ──────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    date: 'Sep 2020 – Jul 2025',
    degree: 'B.Eng. Computers & Communications Engineering',
    school: 'Alexandria University',
    gpa: '3.2 / 4.0',
    note: 'Graduation Project: Deepfake Audio Detection — wav2vec + CNN classifier with TTS-based data augmentation. Co-authored IEEE-published research on Arab Twitter sentiment analysis during the Russo-Ukrainian War.',
  },
] as const

// ─── Certifications ─────────────────────────────────────────────────────────
export const CERTIFICATIONS = [
  {
    icon: '🤖',
    name: 'Supervised Learning, Machine Learning Specialization',
    org: 'Coursera · DeepLearning.AI',
    url: 'https://www.coursera.org/account/accomplishments/specialization/VG78BC8FRAF9',
  },
  {
    icon: '📊',
    name: 'Google Data Analysis Certificate',
    org: 'Coursera · Google',
    url: 'https://www.coursera.org/account/accomplishments/verify/37D3L2XJPFPU',
  },
  {
    icon: '🧠',
    name: 'Deep Learning Specialization',
    org: 'Coursera · DeepLearning.AI',
    url: 'https://www.coursera.org/account/accomplishments/verify/PZFHRRDQHFX8',
  },
  {
    icon: '⚡',
    name: 'Advanced Learning Algorithms',
    org: 'Coursera · DeepLearning.AI',
    url: 'https://www.coursera.org/account/accomplishments/verify/TFGD9EXNRCQS',
  },
] as const

// ─── Publication ────────────────────────────────────────────────────────────
export const PUBLICATION = {
  title: 'Arab Twitter Reactions to the Russo-Ukrainian War: Semi-Supervised Learning for Sentiment Analysis and Topic Modeling',
  journal: 'IEEE Xplore',
  url: 'https://ieeexplore.ieee.org/document/10753204',
  desc: 'Co-authored published research analyzing Arab Twitter reactions at scale using semi-supervised NLP — sentiment classification, topic discovery, and large-scale social media data analysis.',
} as const
