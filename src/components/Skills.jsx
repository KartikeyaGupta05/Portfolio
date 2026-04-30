import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Section from './Section'
import { skillCategories } from '../data/portfolio'

function SkillBar({ name, Icon, level, delay, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="text-base text-neon-blue transition-all group-hover:scale-125 group-hover:text-neon-green" />
          <span className="text-xs font-medium text-slate-200">{name}</span>
        </div>
        <span className="font-mono text-[10px] text-slate-600 transition-colors group-hover:text-neon-blue">
          {level}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-dark-600">
        {isInView && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${level}%` }}
            transition={{ duration: 1.4, delay: delay + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue"
            style={{ backgroundSize: '200% 100%' }}
          >
            {/* Shimmer effect */}
            <motion.div
              animate={{ x: ['0%', '200%'] }}
              transition={{ duration: 2, delay: delay + 1.5, repeat: Infinity, repeatDelay: 3 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{ width: '50%' }}
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <Section
      id="skills"
      title="Skills & Technologies"
      subtitle="Technologies I use to bring ideas to life"
    >
      <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: catIdx * 0.08, type: 'spring', stiffness: 120 }}
            className="glass tilt-card rounded-xl p-5 transition-all duration-300 hover:border-neon-blue/20 glow-blue-hover"
          >
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-neon-blue">
              <span className="h-px flex-1 bg-gradient-to-r from-neon-blue/30 to-transparent" />
              {category.title}
              <span className="h-px flex-1 bg-gradient-to-l from-neon-blue/30 to-transparent" />
            </h3>
            <div className="flex flex-col gap-3">
              {category.skills.map((skill, skillIdx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  Icon={skill.icon}
                  level={skill.level}
                  delay={catIdx * 0.08 + skillIdx * 0.06}
                  isInView={isInView}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
