import { useRef } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import Section from './Section'
import { achievements } from '../data/portfolio'

function AnimatedCounter({ target, duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const num = parseInt(target.replace(/[^0-9]/g, ''), 10) || 0
    const ctrl = animate(0, num, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setCount(Math.floor(v)),
    })
    return () => ctrl.stop()
  }, [isInView, target, duration])

  const prefix = target.startsWith('#') ? '#' : ''
  const suffix = target.includes('+') ? '+' : ''

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  )
}

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <Section id="achievements" title="Achievements" subtitle="Milestones from my competitive coding journey">
      <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 100 }}
            className="glass tilt-card group relative overflow-hidden rounded-2xl p-6 text-center transition-all duration-300 hover:border-neon-blue/20 glow-blue-hover neon-border"
          >
            {/* Bg number watermark */}
            <div className="absolute -right-3 -top-2 font-mono text-7xl font-black text-white/[0.02] select-none">
              {a.metric}
            </div>

            <div className="relative z-10">
              <div className="mb-3 text-3xl">{a.icon}</div>
              <div className="mb-1 text-3xl font-black gradient-text-blue">
                <AnimatedCounter target={a.metric} />
              </div>
              <div className="mb-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                {a.label}
              </div>
              <h3 className="mb-2 text-sm font-semibold text-white">{a.title}</h3>
              <p className="text-[11px] leading-relaxed text-slate-500">{a.description}</p>
            </div>

            {/* Hover highlight */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-neon-blue/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
