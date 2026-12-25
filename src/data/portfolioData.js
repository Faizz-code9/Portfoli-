// ─── Navigation Items ───────────────────────────────────────────
export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const baseUrl = import.meta.env.BASE_URL;

// ─── Hero Section ───────────────────────────────────────────────
export const heroData = {
  name: 'Mohammed Faizan',
  subtitle: 'AI/ML Engineer & Software Developer',
  bio: 'B.Tech Computer Science (AI & ML) student building agentic AI systems, embedded security hardware, and full-stack applications with a focus on secure, real-world engineering.',
  resumeUrl: `${baseUrl}Mohammed_Faizan_Resume.pdf?v=20261016`,
  cvUrl: `${baseUrl}Mohammed_Faizan_CV_Photo.pdf?v=20261016`,
  photoUrl: `${baseUrl}assets/faizan_photo.jpeg`,
  phone: '+91 7019569171',
  email: 'madmaxboi.98@gmail.com',
  location: 'Bengaluru, Karnataka, India',
  social: {
    github: 'https://github.com/Faizz-code9',
    linkedin: 'https://www.linkedin.com/in/mohammed-faizan-9a69a4357/',
    twitter: 'https://x.com/Faizz_98_',
  },
};

// ─── Projects ───────────────────────────────────────────────────
export const projectsData = [
  {
    id: 1,
    title: 'Agentic AI SOC Analyst',
    category: 'Agentic AI & Security',
    description: 'Built an autonomous team of AI agents using LangGraph and Wazuh SIEM that automatically review security alerts, investigate threats, and orchestrate incident response.',
    features: [
      'Autonomous multi-agent alert investigation workflows',
      'Wazuh SIEM integration with real-time threat parsing',
      'Layered prompt injection mitigation & firewall defenses',
      'Live interactive telemetry dashboard with IP blocking',
      'Semantic similarity lookup with ChromaDB & PostgreSQL',
    ],
    technologies: ['Python', 'LangGraph', 'Wazuh SIEM', 'PostgreSQL', 'ChromaDB', 'HTMX', 'FastAPI'],
    image: `${baseUrl}assets/p1.png`,
    githubUrl: 'https://github.com/Faizz-code9',
    liveUrl: 'https://github.com/Faizz-code9',
    gradientFrom: '#06b6d4',
    gradientTo: '#3b82f6',
  },
  {
    id: 2,
    title: 'BharatKey – Hardware Security Key',
    category: 'Hardware Security & Cryptography',
    description: 'Open-source FIDO2/WebAuthn hardware security key implemented on an STM32F411 MCU for passwordless authentication across Google, GitHub, and enterprise portals.',
    features: [
      'FIDO2 / WebAuthn passwordless authentication protocol',
      'Hardware-accelerated ECDSA P-256 crypto operations',
      'USB HID communications stack & CTAP2 authentication',
      'Smart-card digital PDF signing with mbedTLS engine',
      'Tamper-resistant on-chip flash credential storage',
    ],
    technologies: ['C', 'STM32', 'USB', 'mbedTLS', 'FIDO2', 'CTAP2', 'Cryptography'],
    image: `${baseUrl}assets/p2.png`,
    githubUrl: 'https://github.com/Faizz-code9',
    liveUrl: 'https://github.com/Faizz-code9',
    gradientFrom: '#a855f7',
    gradientTo: '#ec4899',
  },
  {
    id: 3,
    title: 'Multi-Material Defect Inspection System',
    category: 'Computer Vision & Edge AI',
    description: 'Architected an edge computer vision pipeline (ResNet-18 + YOLOv10) detecting 25 defect classes across Steel, Aluminum, and Wood with real-time hardware defect rejection.',
    features: [
      'Edge CV pipeline (ResNet-18 + YOLOv10) across 25 defect classes',
      'Steel, Aluminum & Wood inspection with +14.2% micro-scratch recall',
      'Custom shape-descriptor module for fine surface anomaly detection',
      'Low-latency FastAPI/WebSocket backend streaming live diagnostics at ~45ms/frame (22 FPS)',
      'Integrated ESP32 microcontroller triggering real-time defect-rejection hardware',
    ],
    technologies: ['PyTorch', 'YOLOv10', 'ResNet-18', 'FastAPI', 'WebSockets', 'ESP32', 'Python'],
    image: `${baseUrl}assets/p3.png`,
    githubUrl: 'https://github.com/Faizz-code9',
    liveUrl: 'https://github.com/Faizz-code9',
    gradientFrom: '#8b5cf6',
    gradientTo: '#ec4899',
  },
  {
    id: 4,
    title: 'TRISP – Safety-Aware Routing Engine',
    category: 'AI & Graph Intelligence',
    description: 'Real-time safety-aware routing engine covering Bengaluru’s 65 km² street network. Integrates live TomTom & OpenWeatherMap APIs with a 3-stage Mistral-7B crime intelligence pipeline.',
    features: [
      'Twin-probe TSA-NAMOA* resolving Pareto Front Collapse',
      'Real-time safety routing over Bengaluru’s 65 km² grid',
      '3-stage Mistral-7B RSS crime-intelligence processing',
      '0% worst-case failures & +2.28% cost reduction in 600 queries',
      'Co-authored IEEE research submission with 1.03s latency',
    ],
    technologies: ['Python', 'Mistral-7B', 'TomTom API', 'OpenWeatherMap', 'Algorithms', 'FastAPI'],
    image: `${baseUrl}assets/p4.png`,
    githubUrl: 'https://github.com/Faizz-code9',
    liveUrl: 'https://github.com/Faizz-code9',
    gradientFrom: '#f59e0b',
    gradientTo: '#ef4444',
  },
];

// ─── Experience ─────────────────────────────────────────────────
export const experienceData = [
  {
    year: 'Nov 2026 — Present',
    role: 'Research and Development Intern',
    company: 'eMudhra',
    description: 'Currently working as a Research and Development Intern (Hybrid) at eMudhra in Bengaluru, following selection among the Top 19 out of 95+ teams at the eMudhra Hackathon 2026.',
    tech: ['R&D', 'Security Engineering', 'Applied AI', 'Cryptography'],
    iconColor: 'text-cyan-400',
  },
  {
    year: 'Dec 2026 — Present',
    role: 'Teaching Assistant (MPCA)',
    company: 'PES University',
    description: 'Appointed Teaching Assistant for Microprocessor and Computer Architecture under Dr. Jayashree R, Chairman, Department of CSE (AI & ML), mentoring students in computer architecture and RISC-V fundamentals.',
    tech: ['MPCA', 'RISC-V', 'Computer Architecture', 'Mentoring'],
    iconColor: 'text-amber-400',
  },
  {
    year: 'Jun 2026 — Jul 2026',
    role: 'Research Intern',
    company: 'Center for Cloud Computing and Big Data, PES University',
    description: 'Engineered TRISP, a real-time safety-aware routing engine for Bengaluru’s 65 km² street network using live TomTom and OpenWeatherMap APIs. Designed TSA-NAMOA*, a twin-probe algorithm resolving Pareto Front Collapse in NAMOA* under peak-hour traffic, backed by a 3-stage Mistral-7B RSS crime-intelligence pipeline. Beat 5-factor literature baselines in a 600-query evaluation (0% worst-case failures, +2.28% cost reduction, 1.03s latency); co-authored an IEEE submission.',
    tech: ['Python', 'TomTom API', 'OpenWeatherMap', 'Mistral-7B', 'TSA-NAMOA*', 'FastAPI'],
    iconColor: 'text-cyan-400',
  },
  {
    year: 'Jan 2026 — Dec 2026',
    role: 'Teaching Assistant (Python & C)',
    company: 'PES University',
    description: 'Python Programming (Aug 2026 – Dec 2026, under Dr. Manjula K): Designed lecture slides and HackerRank coding challenges; evaluated student submissions for code quality and problem-solving. C Programming (Jan 2026 – May 2026 session / Feb–Oct 2026 appointment, under Dr. Sudhamani M J): Assisted with “Problem Solving with C”, teaching fundamentals, memory management, pointers, and designing quizzes and study materials.',
    tech: ['Python', 'C Programming', 'HackerRank', 'Data Structures', 'Algorithms', 'Mentorship'],
    iconColor: 'text-purple-400',
  },
  {
    year: 'Aug 2025 — Jul 2026',
    role: 'Junior Manager → Senior General Body',
    company: 'AIESEC in Bengaluru',
    description: 'Served as Junior Manager (Aug 2025 – Feb 2026) and Senior General Body member (Feb 2026 – Jul 2026) in the Incoming Corporate Sector. Led cold-calling outreach and market research to secure client meetings with Bengaluru startups, and matched international applicants with corporate internships across India.',
    tech: ['Corporate Relations', 'Market Research', 'Client Outreach', 'Leadership', 'Negotiation'],
    iconColor: 'text-green-400',
  },
];

// ─── Education ──────────────────────────────────────────────────
export const educationData = [
  {
    period: '2024 — 2028',
    degree: 'B.Tech in Computer Science (AI & ML)',
    institution: 'PES University, Bengaluru, KA',
    cgpa: 'Top Academic Standing',
    icon: '🎓',
  },
  {
    period: '2022 — 2024',
    degree: 'Pre-University (State Board of Karnataka)',
    institution: 'Falcon Group Of Institutions, Bengaluru, KA',
    cgpa: '95.88%',
    icon: '📖',
  },
  {
    period: '2021 — 2022',
    degree: 'Grade 10 (State Board of Karnataka)',
    institution: 'GEM School, Bengaluru, KA',
    cgpa: '97.00%',
    icon: '📚',
  },
];

// ─── Achievements / Awards ─────────────────────────────────────
export const achievementsData = [
  {
    title: '1st Place – HackArena 2.0 (Ignite Room)',
    subtitle: 'Bangalore Zonal Champions → Delhi Grand Finalists (Agentic AI SOC Analyst).',
    period: '2025–2026',
    badge: 'Zonal Winner',
    icon: '🏆',
  },
  {
    title: 'Top 6 – Computer Vision Hackathon (RVCE)',
    subtitle: 'Top 6 out of 175 teams & Top 2 in Track — 1st India Computer Vision Hackathon.',
    period: '2026',
    badge: 'RVCE Top 6',
    icon: '👁️',
  },
  {
    title: '3rd Place – CyberClash Hackathon 2026',
    subtitle: '3rd place at CyberClash Hackathon organized by PESU C-ISFCR.',
    period: '2026',
    badge: 'Rank 3',
    icon: '🛡️',
  },
  {
    title: 'Top 19 – eMudhra Hackathon 2026',
    subtitle: 'Shortlisted Top 19 out of 95+ teams for BharatKey (FIDO2/WebAuthn hardware key).',
    period: '2026',
    badge: 'Top 19 / 95+',
    icon: '🔐',
  },
  {
    title: '4x CNR Scholarship Recipient',
    subtitle: 'Prestigious merit scholarship recipient at PES University.',
    period: '2024–Present',
    badge: 'Merit Award',
    icon: '🎖️',
  },
  {
    title: 'Top 10 in 4 Hackathons',
    subtitle: 'Top 15 in 2 CTFs; Mentor at State-Level Hackathon.',
    period: '2024–2026',
    badge: 'Hackathon Finalist',
    icon: '🚀',
  },
  {
    title: 'Head of Volunteers & Student Coordinator',
    subtitle: 'AI 360° Unmasking AI for Society – Pre-Summit Event of India-AI Impact Summit 2026, PES University (Nov 2025 – Present).',
    period: '2025–Present',
    badge: 'Leadership',
    icon: '🌟',
  },
  {
    title: 'Campus Involvement: 5 Student Clubs',
    subtitle: 'AIESEC, Samarpana (PR Executive), Weal (Marketing), PES Debate Society (Member), and The Alcoding Club (Tech Team).',
    period: '2024–Present',
    badge: 'Campus Clubs',
    icon: '🤝',
  },
  {
    title: 'Best Outgoing Student of the Year',
    subtitle: 'Valedictorian & Outstanding Student Award (GEM School 2022).',
    period: '2022',
    badge: 'Gold Medalist',
    icon: '⭐',
  },
];

// ─── Certificates Carousel ──────────────────────────────────────
export const certificatesData = [
  {
    id: 1,
    title: 'CyberClash Hackathon 2026 – 3rd Place',
    issuer: 'PESU C-ISFCR',
    date: 'Feb 2026',
    color: '#A855F7',
    link: `${baseUrl}certificates/cyberclash-3rd-place-2026.pdf`,
  },
  {
    id: 2,
    title: '1st India CV Hackathon – Finalist',
    issuer: 'RVCE · IEEE · MeitY',
    date: 'Aug 2026',
    color: '#06B6D4',
    link: `${baseUrl}certificates/rvce-cv-hackathon-finalist-2026.pdf`,
  },
  {
    id: 3,
    title: 'Bharatiya Antariksh Hackathon 2026',
    issuer: 'ISRO & Hack2skill',
    date: '2026',
    color: '#F59E0B',
    credentialId: '2026H2S06BAH-P05884',
    link: `${baseUrl}certificates/bharatiya-antariksh-hackathon-2026.pdf`,
  },
  {
    id: 4,
    title: 'Teaching Assistantship – Problem Solving with C',
    issuer: 'PES University',
    date: 'Jan–May 2026',
    color: '#10B981',
    link: `${baseUrl}certificates/teaching-assistantship-c-2026.jpg`,
  },
  {
    id: 5,
    title: 'HackArena 2.0 Zonals Round',
    issuer: 'Ignite Room',
    date: 'Jun 2026',
    color: '#EC4899',
    credentialId: 'de3aa333-b1c1-42c3-8c78-2c0f72c487dd',
    link: `${baseUrl}certificates/hackarena-zonals-2026.pdf`,
    verifyUrl: 'https://credsverse.com/credentials/de3aa333-b1c1-42c3-8c78-2c0f72c487dd',
  },
  {
    id: 6,
    title: 'HealthHack: 24-Hour Healthcare Hackathon',
    issuer: 'WEAL, PES University',
    date: 'Mar 2026',
    color: '#3B82F6',
    link: `${baseUrl}certificates/healthhack-weal-2026.pdf`,
  },
  {
    id: 7,
    title: 'PBCTF 5.0 – Capture The Flag',
    issuer: 'Point Blank',
    date: 'Jul 2026',
    color: '#10B981',
    link: `${baseUrl}certificates/pbctf-5-2026.pdf`,
  },
  {
    id: 8,
    title: 'MYSTARA 24-Hour Hackathon',
    issuer: 'PES University',
    date: 'Oct 2025',
    color: '#6366F1',
    link: `${baseUrl}certificates/mystara-hackathon-2025.pdf`,
  },
  {
    id: 9,
    title: 'Mastering ChatGPT (AI) & PowerPoint',
    issuer: 'Udemy',
    date: 'Jul 2025',
    color: '#A855F7',
    credentialId: 'UC-4bc96873-6f30-4bd7-a7cf-446d35e81ce0',
    link: 'https://ude.my/UC-4bc96873-6f30-4bd7-a7cf-446d35e81ce0',
  },
  {
    id: 10,
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Jul 2025',
    color: '#06B6D4',
    credentialId: 'StqA4gNhzWFZEKfWz',
    link: null,
  },
  {
    id: 11,
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Jul 2025',
    color: '#3B82F6',
    credentialId: 'e6dCTiSq9Hyoq75tN',
    link: null,
  },
];

// ─── Skills (Physics Playground) ────────────────────────────────
export const skillsData = [
  { key: 'python', label: 'Python', color: '#3776AB' },
  { key: 'langgraph', label: 'LangGraph', color: '#22D3EE' },
  { key: 'c', label: 'C/C++', color: '#00599C' },
  { key: 'rust', label: 'Rust', color: '#DEA584' },
  { key: 'react', label: 'React', color: '#61DAFB' },
  { key: 'next', label: 'Next.js', color: '#E0E0E0' },
  { key: 'fastapi', label: 'FastAPI', color: '#009688' },
  { key: 'wazuh', label: 'Wazuh', color: '#10B981' },
  { key: 'docker', label: 'Docker', color: '#2496ED' },
  { key: 'kubernetes', label: 'Kubernetes', color: '#326CE5' },
  { key: 'postgres', label: 'PostgreSQL', color: '#336791' },
  { key: 'mongodb', label: 'MongoDB', color: '#10AA50' },
  { key: 'chromadb', label: 'ChromaDB', color: '#F59E0B' },
  { key: 'tailwind', label: 'Tailwind', color: '#38BDF8' },
  { key: 'linux', label: 'Linux', color: '#FCC624' },
  { key: 'git', label: 'Git', color: '#F05032' },
];

// ─── LeetCode & Coding Stats ───────────────────────────────────
export const leetcodeStats = {
  rank: 'Top 5%',
  badges: '12+',
  reputation: '950+',
  solved: 480,
  total: 1200,
  easy: { solved: 210, total: 450, beats: 92 },
  medium: { solved: 215, total: 550, beats: 88 },
  hard: { solved: 55, total: 200, beats: 84 },
};

// ─── GitHub Stats ───────────────────────────────────────────────
export const githubStats = {
  grade: 'A+',
  repos: '35+',
  stars: '120+',
  contributions: '1,450+',
  prs: '65+',
  commits: '820+',
  issues: '28',
  contributed: '18',
  languages: [
    { name: 'Python', pct: 48.5, color: '#3776AB' },
    { name: 'C/C++', pct: 24.2, color: '#00599C' },
    { name: 'JavaScript', pct: 15.8, color: '#F7DF1E' },
    { name: 'Rust', pct: 7.5, color: '#DEA584' },
    { name: 'HTML/CSS', pct: 4.0, color: '#E34C26' },
  ],
};

// ─── Section Accent Colors (Cosmic Deep Space Nebula Tones) ─────
export const sectionAccents = {
  hero:         { a: 'rgba(56,189,248,0.08)',  b: 'rgba(168,85,247,0.06)',   c: 'rgba(99,102,241,0.06)' },
  about:        { a: 'rgba(245,158,11,0.08)',  b: 'rgba(236,72,153,0.06)',   c: 'rgba(139,92,246,0.06)' },
  projects:     { a: 'rgba(34,211,238,0.08)',  b: 'rgba(59,130,246,0.06)',   c: 'rgba(168,85,247,0.06)' },
  experience:   { a: 'rgba(168,85,247,0.08)',  b: 'rgba(59,130,246,0.06)',   c: 'rgba(236,72,153,0.06)' },
  skills:       { a: 'rgba(16,185,129,0.08)',  b: 'rgba(34,211,238,0.06)',   c: 'rgba(99,102,241,0.06)' },
  certificates: { a: 'rgba(245,158,11,0.08)',  b: 'rgba(239,68,68,0.06)',    c: 'rgba(168,85,247,0.06)' },
  contact:      { a: 'rgba(34,211,238,0.08)',  b: 'rgba(168,85,247,0.06)',   c: 'rgba(59,130,246,0.06)' },
  default:      { a: 'rgba(56,189,248,0.08)',  b: 'rgba(168,85,247,0.06)',   c: 'rgba(99,102,241,0.06)' },
};


