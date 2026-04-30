import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBookOpen, FiCode, FiAward, FiTerminal } from 'react-icons/fi'
import Section from './Section'
import { personalInfo } from '../data/portfolio'

const highlights = [
  {
    icon: FiCode,
    title: 'MERN Stack',
    text: 'Full-stack development with MongoDB, Express, React, and Node.js',
    cmd: 'npm run build',
  },
  {
    icon: FiAward,
    title: '700+ DSA',
    text: 'Strong problem-solving skills across multiple competitive platforms',
    cmd: 'solve --all',
  },
  {
    icon: FiBookOpen,
    title: `CGPA ${personalInfo.education.cgpa}`,
    text: `${personalInfo.education.degree} from GL Bajaj (${personalInfo.education.year})`,
    cmd: 'cat grades.txt',
  },
]

const stats = [
  { label: 'Problems Solved', value: '700+' },
  { label: 'LeetCode Rating', value: '1900+' },
  { label: 'Projects Built', value: '10+' },
  { label: 'Tech Stack', value: 'MERN' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Get to know the developer behind the code"
    >
      <div ref={ref}>
        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass neon-border rounded-xl p-4 text-center"
            >
              <div className="text-2xl font-black gradient-text-blue">{s.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="mb-5 leading-relaxed text-slate-300 text-sm md:text-base">
              {personalInfo.summary}
            </p>
            <p className="mb-6 leading-relaxed text-slate-400 text-xs md:text-sm">
              I thrive on building products that balance performance with aesthetics.
              From designing REST APIs to crafting interactive frontends, I enjoy
              every layer of the stack. When I'm not coding, you'll find me grinding
              DSA problems or exploring system design patterns.
            </p>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'MongoDB', 'AWS', 'DSA', 'System Design', 'Socket.io', 'REST APIs'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/8 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] font-medium text-slate-400"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right — Terminal cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-3"
          >
            {highlights.map(({ icon: Icon, title, text, cmd }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                className="glass group flex items-start gap-4 rounded-xl p-4 transition-all duration-300 hover:border-neon-blue/20 glow-blue-hover"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-neon-blue/10 text-neon-blue transition-colors group-hover:bg-neon-blue/20">
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-semibold text-white text-sm">{title}</h3>
                    <span className="font-mono text-[9px] text-slate-600">
                      <FiTerminal className="mr-1 inline" size={8} />
                      {cmd}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">{text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
