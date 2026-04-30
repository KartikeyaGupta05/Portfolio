import { FiGithub, FiLinkedin, FiMail, FiTerminal } from 'react-icons/fi'
import { personalInfo } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-white/5 bg-dark-900/60 backdrop-blur-sm py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="glitch-hover text-lg font-bold text-white">
          Kartikeya<span className="text-neon-blue">.</span>
          <span className="text-neon-green">dev</span>
        </a>

        <div className="flex gap-3">
          {[
            { icon: FiGithub, href: personalInfo.github },
            { icon: FiLinkedin, href: personalInfo.linkedin },
            { icon: FiMail, href: `mailto:${personalInfo.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 text-slate-500 transition-all hover:border-neon-blue/30 hover:text-neon-blue hover:bg-neon-blue/5"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        <p className="flex items-center gap-1.5 font-mono text-[10px] text-slate-600">
          <FiTerminal size={10} />
          &copy; {year} Kartikeya Gupta
          <span className="text-slate-700">|</span>
          Built with React + Tailwind
          <span className="text-neon-green terminal-cursor" />
        </p>
      </div>
    </footer>
  )
}
