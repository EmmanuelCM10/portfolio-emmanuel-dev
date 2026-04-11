import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { experiences } from '../data/experiences'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [expanded, setExpanded] = useState<number | null>(null)

  const toggle = (i: number) => setExpanded(expanded === i ? null : i)

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: '100px 24px',
        background: 'var(--surface)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex items-center gap-3 mb-3"
        style={{ fontSize: '0.7rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
      >
        <span style={{ width: '24px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
        Trajetória
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="font-serif mb-16 leading-tight"
        style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
      >
        Experiência <span style={{ color: 'var(--accent)' }}>Profissional</span>
      </motion.h2>

      <div className="timeline" style={{ maxWidth: '900px' }}>
        {experiences.map((exp, i) => (
          <motion.div
            key={`${exp.company}-${i}`}
            custom={i + 2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="timeline-item"
          >
            {/* Header */}
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
              <div>
                <span
                  className="text-xl font-bold tracking-tight block"
                  style={{ letterSpacing: '-0.3px' }}
                >
                  {exp.company}
                </span>
                <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
                  {exp.role}
                </span>
              </div>
              <span className="font-mono text-xs" style={{ color: 'var(--text-dim)' }}>
                {exp.period}
              </span>
            </div>

            {/* Descrição — desktop: sempre visível */}
            <div className="hidden md:block">
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {exp.description}
              </p>
            </div>

            {/* Descrição — mobile: colapsável */}
            <div className="block md:hidden">
              <AnimatePresence initial={false}>
                {expanded === i && (
                  <motion.div
                    key="desc"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                      {exp.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => toggle(i)}
                className="flex items-center gap-1.5 mb-4 transition-colors duration-200"
                style={{
                  color: 'var(--accent)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {expanded === i ? 'Recolher descrição' : 'Ver descrição'}
                <motion.span
                  animate={{ rotate: expanded === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: 'inline-flex' }}
                >
                  <ChevronDown size={15} />
                </motion.span>
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(0,229,160,0.08)',
                    color: 'var(--accent)',
                    border: '1px solid rgba(0,229,160,0.12)',
                    letterSpacing: '0.3px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
