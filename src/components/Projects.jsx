import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi'
import Section from './Section'
import { projects } from '../data/portfolio'

function ProjectCard({ project, index, isInView }) {
  const { title, subtitle, description, stack, highlights, color, image, link, github } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
      className="project-card group tilt-card glass relative overflow-hidden rounded-2xl transition-all duration-500"
    >
      {/* Image Preview */}
      <div className="project-img-wrapper relative h-48 w-full sm:h-56">
        <img
          src={image}
          alt={`${title} homepage`}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />

        {/* Top-right floating buttons */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 backdrop-blur-sm text-white/80 hover:text-white transition-all border border-white/10"
          >
            <FiGithub size={15} />
          </a>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 backdrop-blur-sm text-white/80 hover:text-white transition-all border border-white/10"
          >
            <FiExternalLink size={15} />
          </a>
        </div>

        {/* Status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-sm px-3 py-1 border border-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 status-dot" />
          <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-wider">Live</span>
        </div>

        {/* Colored accent line */}
        <div
          className="absolute bottom-0 left-0 h-[2px] w-full"
          style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        />
      </div>

      {/* Content */}
      <div className="relative p-5 sm:p-6">
        {/* Header */}
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-white sm:text-xl">
              {title}
              <FiArrowUpRight
                size={16}
                className="text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neon-blue"
              />
            </h3>
            <p className="mt-0.5 font-mono text-xs" style={{ color }}>
              {subtitle}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
          {description}
        </p>

        {/* Highlights */}
        <div className="mb-4 grid grid-cols-2 gap-1.5">
          {highlights.map((h) => (
            <div key={h} className="flex items-center gap-2 text-[11px] text-slate-300 font-mono">
              <span className="h-1 w-1 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              {h}
            </div>
          ))}
        </div>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5">
          {stack.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono font-medium text-slate-400 transition-colors group-hover:border-white/10 group-hover:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full opacity-0 blur-[100px] transition-opacity duration-500 group-hover:opacity-15"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Production-grade applications I've built and deployed"
    >
      <div ref={ref} className="grid gap-6 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} isInView={isInView} />
        ))}
      </div>
    </Section>
  )
}
