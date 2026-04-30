import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiTerminal } from 'react-icons/fi'
import Section from './Section'
import { personalInfo } from '../data/portfolio'

const contactLinks = [
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, cmd: 'mail --send' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/KartikeyaGupta05', href: personalInfo.github, cmd: 'git remote' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/kartikeyagupta05', href: personalInfo.linkedin, cmd: 'connect --pro' },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section id="contact" title="Get In Touch" subtitle="Have a project in mind? Let's build something great together.">
      <div ref={ref} className="mx-auto max-w-3xl">
        <div className="grid gap-4 md:grid-cols-3">
          {contactLinks.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 100 }}
              className="glass tilt-card group flex flex-col items-center gap-3 rounded-xl p-5 text-center transition-all duration-300 hover:border-neon-blue/20 glow-blue-hover neon-border"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-neon-blue/10 text-neon-blue transition-all group-hover:bg-neon-blue/20 group-hover:scale-110">
                <c.icon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{c.label}</h3>
                <p className="mt-1 text-[11px] text-slate-400 break-all">{c.value}</p>
              </div>
              <span className="font-mono text-[9px] text-slate-600">
                <FiTerminal className="mr-1 inline" size={8} />
                {c.cmd}
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon-blue to-accent-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neon-blue/20 transition-all hover:shadow-xl hover:shadow-neon-blue/30"
          >
            <FiSend size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            Send me a message
          </a>
        </motion.div>
      </div>
    </Section>
  )
}
