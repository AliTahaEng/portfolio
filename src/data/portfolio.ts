// ─── Person ────────────────────────────────────────────────────────────────
export const PERSON = {
  name: 'Ali Taha Ibrahim',
  title: 'AI Engineer · Multi-Agent Systems · MLOps',
  email: 'alitahaibrahim515@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ali-taha-5841b2285/',
  github: 'https://github.com/AliTahaEng',
  location: 'Doha, Qatar',
  available: true,
  bio: 'AI Engineer with 1.5+ years building production-ready multi-agent architectures, RAG systems, and MLOps pipelines. Currently at Optimize AI in Doha, Qatar delivering end-to-end AI solutions across NLP and computer vision domains.',
}

// ─── Projects ──────────────────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 1, num: '03', featured: true,
    name: 'Multi-Agent AI Platform (SuperHero)',
    desc: 'Full-stack AI orchestration where users describe a task and 8 specialized agents autonomously execute it end-to-end. LLM intent classification, real-time WebSocket streaming, document generation, multimodal file attachments, and live code execution.',
    tech: ['Python', 'FastAPI', 'AutoGen', 'Azure OpenAI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    github: 'https://github.com/AliTahaEng/AI-Platform',
  },
  {
    id: 2, num: '06', featured: false,
    name: 'Real-Time Speech-to-Speech AI',
    desc: 'Full STT→LLM→TTS streaming pipeline with barge-in detection. Deployed as a restaurant receptionist on browser (WebSocket) and phone (Twilio). Whisper large-v3, AutoGen multi-agent, Kokoro TTS.',
    tech: ['Python', 'FastAPI', 'WebSocket', 'Twilio', 'AutoGen', 'Azure OpenAI', 'Whisper', 'PyTorch', 'Docker'],
    github: 'https://github.com/AliTahaEng/Speech-To-Speech',
  },
  {
    id: 3, num: '02', featured: false,
    name: 'WhatsApp Multi-Agent Chatbot',
    desc: 'Production WhatsApp chatbot with 4 specialized agents (Customer Support, Tech Support, Research, Scheduler), intent classification, admin dashboard, rate limiting, and blacklist/whitelist management.',
    tech: ['Node.js', 'Python', 'AutoGen', 'Azure OpenAI', 'WhatsApp Web.js', 'PostgreSQL', 'Express.js'],
    github: 'https://github.com/AliTahaEng/WhatsApp-Chatbot',
  },
  {
    id: 4, num: '01', featured: false,
    name: 'AI Chatbot System with RAG',
    desc: 'Full-stack chatbot with React + Flask. Document ingestion for PDF, DOCX, TXT, images. ChromaDB vector indexing, Google Gemini API, real-time usage statistics dashboard.',
    tech: ['React', 'Flask', 'ChromaDB', 'SentenceTransformers', 'Google Gemini'],
    github: 'https://github.com/AliTahaEng/AI-Chatbot-System-with-RAG',
  },
  {
    id: 5, num: '04', featured: false,
    name: 'Deepfake Audio Detection',
    desc: 'Graduation project — text-to-speech data augmentation + deep learning models classifying real versus synthetic audio with high accuracy using wav2vec and CNNs.',
    tech: ['PyTorch', 'wav2vec', 'CNNs', 'Python'],
    github: 'https://github.com/Mohamed-Emad1/Graduation-Project-CCE-2025',
  },
  {
    id: 6, num: '05', featured: false,
    name: 'Face Detection & Recognition System',
    desc: 'AI models for accurate face detection and recognition using computer vision techniques. Robust performance across diverse lighting conditions and facial orientations.',
    tech: ['Computer Vision', 'PyTorch', 'Python'],
    github: null,
  },
] as const

// ─── Skills ────────────────────────────────────────────────────────────────
export const SKILLS = [
  {
    id: 'ai', label: 'ML & AI', color: '#818cf8', glowColor: 'rgba(99,102,241,0.6)',
    description: 'Machine learning, deep learning, and intelligent systems',
    sub: [
      { name: 'Agentic Systems',    level: 92, core: true as const },
      { name: 'RAG',                level: 90, core: true as const },
      { name: 'LLMs',               level: 88, core: true as const },
      { name: 'Multi-Agent',        level: 86 },
      { name: 'Deep Learning',      level: 84 },
      { name: 'Prompt Engineering', level: 88 },
      { name: 'NLP',                level: 82 },
      { name: 'Computer Vision',    level: 75 },
    ],
    pos: { top: '12%', left: '14%' },
  },
  {
    id: 'fw', label: 'Frameworks', color: '#22d3ee', glowColor: 'rgba(6,182,212,0.6)',
    description: 'AI/ML libraries and orchestration frameworks',
    sub: [
      { name: 'AutoGen',              level: 90, core: true as const },
      { name: 'LangChain',            level: 88, core: true as const },
      { name: 'Transformers',         level: 85 },
      { name: 'PyTorch',              level: 82 },
      { name: 'SentenceTransformers', level: 80 },
      { name: 'Semantic Kernel',      level: 78 },
    ],
    pos: { top: '12%', right: '14%' },
  },
  {
    id: 'ops', label: 'MLOps', color: '#c084fc', glowColor: 'rgba(168,85,247,0.5)',
    description: 'Deployment, monitoring, and model lifecycle management',
    sub: [
      { name: 'Git',              level: 90 },
      { name: 'Docker',           level: 88, core: true as const },
      { name: 'Deployment',       level: 85, core: true as const },
      { name: 'Model Versioning', level: 82 },
      { name: 'Monitoring',       level: 78 },
    ],
    pos: { bottom: '18%', left: '8%' },
  },
  {
    id: 'lang', label: 'Languages', color: '#fbbf24', glowColor: 'rgba(245,158,11,0.5)',
    description: 'Programming and scripting languages',
    sub: [
      { name: 'Python',     level: 95, core: true as const },
      { name: 'HTML',       level: 80 },
      { name: 'JavaScript', level: 75 },
      { name: 'CSS',        level: 72 },
      { name: 'Java',       level: 68 },
      { name: 'C',          level: 65 },
    ],
    pos: { bottom: '18%', right: '8%' },
  },
  {
    id: 'web', label: 'Web Dev', color: '#2dd4bf', glowColor: 'rgba(20,184,166,0.5)',
    description: 'Frontend and backend web frameworks',
    sub: [
      { name: 'React',  level: 82, core: true as const },
      { name: 'Flask',  level: 80 },
      { name: 'Vue.js', level: 75 },
    ],
    pos: { bottom: '6%', left: '30%' },
  },
  {
    id: 'db', label: 'Databases', color: '#fca5a5', glowColor: 'rgba(239,68,68,0.4)',
    description: 'Relational, vector, and NoSQL databases',
    sub: [
      { name: 'ChromaDB',   level: 88, core: true as const },
      { name: 'PostgreSQL', level: 85, core: true as const },
      { name: 'SQL',        level: 82 },
      { name: 'MySQL',      level: 80 },
      { name: 'NoSQL',      level: 72 },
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
      'Designed and implemented Agentic systems and multi-agent architectures to automate complex decision-making',
      'Developed and managed MLOps pipelines with model versioning and monitoring for production deployments',
      'Built and optimized RAG systems for enhanced information retrieval and contextual response generation',
      'Engineered and fine-tuned AI/ML models across NLP and computer vision at scale',
    ],
  },
  {
    date: 'Aug 2023 – Oct 2023',
    role: 'Front-End Developer Intern',
    company: 'RMZTech',
    location: 'Egypt',
    bullets: [
      'Built and deployed a responsive multi-page website using Vue.js framework',
      'Optimized front-end performance and code maintainability following best practices',
    ],
  },
  {
    date: 'May 2023 – Aug 2023',
    role: 'AI Internship',
    company: 'WE',
    location: 'Egypt',
    bullets: [
      'Contributed to ML pipelines and model experiments for production-oriented tasks',
      'Gained hands-on experience in data preprocessing, model training, and evaluation',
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
    note: 'Graduation project: Deepfake Audio Detection using wav2vec and CNNs. Contributed to IEEE-published NLP research.',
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
  desc: 'Contributed to published research analyzing Arab Twitter reactions at scale using semi-supervised NLP techniques — sentiment classification, topic discovery, and large-scale social media data analysis.',
} as const
