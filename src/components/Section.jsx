import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
  fullWidth = false,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id={id}
      ref={ref}
      className={`relative py-20 md:py-28 ${className}`}
    >
      <div className={fullWidth ? 'w-full' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-14 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {title}
              <span className="gradient-text">.</span>
            </h2>
            {subtitle && (
              <p className="mx-auto max-w-2xl text-base text-slate-400 md:text-lg">
                {subtitle}
              </p>
            )}
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple" />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
