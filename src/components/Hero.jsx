import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiTerminal } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'
import { personalInfo } from '../data/portfolio'

const codeSnippet = `const dev = {
  name: "Kartikeya Gupta",
  role: "Full-Stack Developer",
  stack: ["MERN", "AWS", "DSA"],
  problems_solved: 700,
  status: "available"
};`

export default function Hero() {
  return (
    <section
      id="home"
      className="scanlines relative flex min-h-screen items-center justify-center overflow-hidden bg-grid"
    >
      {/* Orbs */}
      <div className="orb left-[5%] top-[15%] h-80 w-80 bg-neon-blue animate-float" />
      <div className="orb right-[5%] bottom-[15%] h-96 w-96 bg-neon-purple animate-float-delay" />
      <div className="orb left-[40%] top-[70%] h-60 w-60 bg-neon-green animate-float-slow" />

      {/* Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        {/* Left — Text */}
        <div className="text-center lg:text-left">
          {/* Terminal badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hacker-badge mb-6 inline-flex items-center gap-2 rounded-full border border-neon-green/20 bg-neon-green/5 px-5 py-2 text-xs font-mono backdrop-blur-sm"
          >
            <span className="relative h-2 w-2 rounded-full bg-emerald-400 status-dot" />
            <span className="text-neon-green">~/kartikeya</span>
            <span className="text-slate-500">—</span>
            <span className="text-slate-400">ready for deployment</span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-3 font-mono text-sm tracking-widest text-neon-blue"
          >
            <FiTerminal className="mr-2 inline" />
            <span className="text-slate-500">$</span> whoami
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="glitch-hover mb-4 text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          {/* Typing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-5 h-8 font-mono text-base text-neon-green sm:text-lg md:text-xl"
          >
            <span className="text-slate-500 mr-2">&gt;</span>
            <TypeAnimation
              sequence={[
                'Full-Stack Developer_',
                2000,
                'MERN Stack Expert_',
                2000,
                'DSA Knight (1900+ Rating)_',
                2000,
                'Building Production Apps_',
                2000,
                '700+ Problems Crushed_',
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
              className="font-medium"
            />
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mx-auto mb-8 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0"
          >
            {personalInfo.tagline}. Passionate about crafting performant,
            user-centric applications with modern technologies.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon-blue to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-neon-blue/20 transition-all hover:shadow-xl hover:shadow-neon-blue/30"
            >
              View Projects
              <FiArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={personalInfo.resume}
              download
              className="group inline-flex items-center gap-2 rounded-lg border border-neon-purple/30 bg-neon-purple/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-neon-purple/50 hover:bg-neon-purple/20"
            >
              <FiDownload className="transition-transform group-hover:translate-y-0.5" size={15} />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-neon-blue/30 hover:bg-white/10"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex items-center justify-center gap-3 lg:justify-start"
          >
            {[
              { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
              { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: HiOutlineMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-all duration-200 hover:border-neon-blue/40 hover:bg-neon-blue/10 hover:text-neon-blue"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — Code Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: -5 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:block"
        >
          <div className="tilt-card glass rounded-2xl border border-white/5 overflow-hidden shadow-2xl shadow-neon-blue/5">
            {/* Terminal header */}
            <div className="flex items-center gap-2 border-b border-white/5 bg-dark-800/50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">~/kartikeya/profile.js</span>
            </div>
            {/* Code */}
            <div className="p-5">
              <pre className="font-mono text-xs leading-6 sm:text-sm">
                {codeSnippet.split('\n').map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                    className="flex"
                  >
                    <span className="mr-4 select-none text-dark-400">{String(i + 1).padStart(2, ' ')}</span>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: highlightCode(line),
                      }}
                    />
                  </motion.div>
                ))}
              </pre>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-4 flex items-center gap-2 font-mono text-xs"
              >
                <span className="text-neon-green">✓</span>
                <span className="text-slate-500">compiled successfully</span>
                <span className="terminal-cursor text-neon-green" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-slate-600">scroll</span>
          <div className="flex h-8 w-4 items-start justify-center rounded-full border border-white/15 p-1">
            <motion.div className="h-1.5 w-1.5 rounded-full bg-neon-blue" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* Simple syntax highlighting */
function highlightCode(line) {
  return line
    .replace(/(const|let|var)\b/g, '<span style="color:#c084fc">$1</span>')
    .replace(/(".*?")/g, '<span style="color:#34d399">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#f97316">$1</span>')
    .replace(/(\/\/.*)$/g, '<span style="color:#475569">$1</span>')
    .replace(/\b(true|false|null|undefined)\b/g, '<span style="color:#f97316">$1</span>')
}
