import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaAws,
  FaGitAlt,
  FaDatabase,
} from 'react-icons/fa'
import {
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPostman,
  SiJsonwebtokens,
  SiSocketdotio,
  SiPython,
} from 'react-icons/si'
import { TbSql } from 'react-icons/tb'

/* ─── Personal Info ──────────────────────────────────────── */
export const personalInfo = {
  name: 'Kartikeya Gupta',
  role: 'Full-Stack Developer',
  tagline: 'Building scalable digital experiences with MERN Stack',
  summary:
    'Full-Stack Developer with strong DSA skills (700+ problems solved), proficient in MERN stack, REST APIs, real-time systems, and AWS deployment. Currently pursuing B.Tech CSE (AI & DS) at GL Bajaj with a CGPA of 8.34.',
  education: {
    degree: 'B.Tech CSE (AI & DS)',
    institution: 'GL Bajaj Institute of Technology and Management',
    year: '2023-2027',
    cgpa: '8.34',
  },
  resume: '/resume.pdf',
  email: 'kartikeya.gupta2023@glbajajgroup.org',
  github: 'https://github.com/KartikeyaGupta05',
  linkedin: 'https://www.linkedin.com/in/kartikeyagupta05',
}

/* ─── Projects ───────────────────────────────────────────── */
export const projects = [
  {
    title: 'DevCanvas',
    subtitle: 'AI-Powered Code Editor',
    description:
      'Multi-language code execution engine supporting 7+ languages with AI-powered debugging and voice-to-code capabilities. Real-time collaboration meets intelligent code assistance.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    highlights: [
      '7+ language support',
      'AI debugging assistant',
      'Voice-to-code input',
      'Real-time execution',
    ],
    color: '#00d4ff',
    image: '/projects/devcanvas.png',
    link: 'https://devcanvas-ecru.vercel.app/',
    github: 'https://github.com/KartikeyaGupta05/DevCanvas',
  },
  {
    title: 'Zwigato',
    subtitle: 'Food Delivery System',
    description:
      'Full-stack food delivery platform with real-time order tracking via Socket.io. Features three separate dashboards for users, restaurants, and delivery drivers.',
    stack: ['React', 'Node.js', 'Socket.io', 'Razorpay', 'JWT'],
    highlights: [
      'Real-time tracking',
      '3 dashboards',
      '20+ REST APIs',
      'Payment integration',
    ],
    color: '#f97316',
    image: '/projects/zwigato.png',
    link: 'https://zwigato-drab.vercel.app/',
    github: 'https://github.com/KartikeyaGupta05/Zwigato',
  },
  {
    title: 'Mini SQL Engine',
    subtitle: 'Query Execution Pipeline',
    description:
      'Custom-built SQL query execution pipeline with Parser > Executor architecture. Optimized search operations using HashMap indexing for O(1) lookup performance.',
    stack: ['Java', 'Data Structures', 'Algorithms'],
    highlights: [
      'Custom parser',
      'HashMap indexing',
      'O(1) search',
      'Pipeline architecture',
    ],
    color: '#a855f7',
    image: '/projects/minisql.png',
    link: 'https://github.com/KartikeyaGupta05/mini-sql-query-engine',
    github: 'https://github.com/KartikeyaGupta05/mini-sql-query-engine',
  },
  {
    title: 'Monastery360',
    subtitle: 'Digital Heritage Platform',
    description:
      'Digital heritage platform built for SIH 2025 to preserve Sikkim heritage. Features immersive 360-degree virtual tours and AI-powered narration for enhanced cultural accessibility.',
    stack: ['React', 'Node.js', 'Three.js', 'OpenAI API', 'MongoDB'],
    highlights: [
      '360 Virtual Tours',
      'AI Narration',
      '1,000+ Virtual Visits',
      'SIH 2025 Project',
    ],
    color: '#8b5cf6',
    image: '/projects/monastery360.png',
    link: 'https://monastery360-ten.vercel.app/',
    github: 'https://github.com/KartikeyaGupta05/monastery360',
  },
]

/* ─── Skills ─────────────────────────────────────────────── */
export const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: FaJava, level: 95 },
      { name: 'JavaScript', icon: SiJavascript, level: 90 },
      { name: 'SQL', icon: TbSql, level: 85 },
      { name: 'Python', icon: SiPython, level: 70 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: FaReact, level: 90 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 88 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, level: 88 },
      { name: 'Express.js', icon: SiExpress, level: 86 },
      { name: 'REST APIs', icon: SiJsonwebtokens, level: 90 },
      { name: 'Socket.io', icon: SiSocketdotio, level: 78 },
    ],
  },
  {
    title: 'Tools & Cloud',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 85 },
      { name: 'Firebase', icon: SiFirebase, level: 75 },
      { name: 'AWS', icon: FaAws, level: 72 },
      { name: 'Git', icon: FaGitAlt, level: 88 },
      { name: 'Postman', icon: SiPostman, level: 82 },
    ],
  },
  {
    title: 'Core CS',
    skills: [
      { name: 'DSA', icon: FaDatabase, level: 95 },
      { name: 'OOPs', icon: FaJava, level: 88 },
      { name: 'System Design', icon: FaDatabase, level: 75 },
    ],
  },
]

/* ─── Achievements ───────────────────────────────────────── */
export const achievements = [
  {
    title: 'Knight on LeetCode',
    description: '1900+ rating with consistent contest performance',
    metric: '1900+',
    label: 'Rating',
    icon: '♞',
  },
  {
    title: '700+ DSA Problems',
    description: 'Solved across LeetCode, CodeForces, and other platforms',
    metric: '700+',
    label: 'Problems',
    icon: '🧩',
  },
  {
    title: 'Weekly Contest Rank',
    description: 'Rank 1058 in LeetCode Weekly Contest',
    metric: '#1058',
    label: 'Rank',
    icon: '🏅',
  },
  {
    title: 'SIH 2025 Finalist',
    description: '6th position waitlist - Smart India Hackathon',
    metric: 'Top 6',
    label: 'Waitlist',
    icon: '🚀',
  },
]

/* ─── Navigation Links ───────────────────────────────────── */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
