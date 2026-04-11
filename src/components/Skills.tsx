import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills, softSkills } from '../data/skills'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Skills() {
  const hardRef = useRef(null)
  const softRef = useRef(null)
  const hardInView = useInView(hardRef, { once: true, margin: '-80px' })
  const softInView = useInView(softRef, { once: true, margin: '-80px' })

  return (
    <section id="skills" style={{ padding: '100px 24px' }}>
      {/* Hard Skills */}
      <div ref={hardRef}>
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={hardInView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-3"
          style={{ fontSize: '0.7rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
        >
          <span style={{ width: '24px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          Competências
        </motion.div>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={hardInView ? 'visible' : 'hidden'}
          className="font-serif mb-14 leading-tight"
          style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
        >
          Hard <span style={{ color: 'var(--accent)' }}>Skills</span>
        </motion.h2>

        {/* Mobile: carrossel com scroll snap */}
        <div
          className="md:hidden flex gap-4 overflow-x-auto pb-2"
          style={{
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="flex-shrink-0 skill-card rounded-2xl p-6"
              style={{
                width: 'calc(80vw)',
                scrollSnapAlign: 'center',
                background: 'var(--surface)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <span className="text-3xl mb-4 block">{skill.emoji}</span>
              <h3 className="text-base font-semibold mb-2">{skill.title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skill.techs.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-md"
                    style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={hardInView ? 'visible' : 'hidden'}
              className="skill-card rounded-2xl p-9"
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <span className="text-3xl mb-4 block">{skill.emoji}</span>
              <h3 className="text-base font-semibold mb-2">{skill.title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {skill.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skill.techs.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-md"
                    style={{ background: 'var(--surface2)', color: 'var(--text-muted)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Soft Skills */}
      <div ref={softRef} style={{ marginTop: '80px' }}>
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={softInView ? 'visible' : 'hidden'}
          className="flex items-center gap-3 mb-3"
          style={{ fontSize: '0.7rem', color: 'var(--accent2)', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
        >
          <span style={{ width: '24px', height: '1px', background: 'var(--accent2)', display: 'inline-block' }} />
          Diferenciais
        </motion.div>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={softInView ? 'visible' : 'hidden'}
          className="font-serif mb-10 leading-tight"
          style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
        >
          Soft <span style={{ color: 'var(--accent2)' }}>Skills</span>
        </motion.h2>

        {/* Mobile: carrossel com scroll snap */}
        <div
          className="md:hidden flex gap-4 overflow-x-auto pb-2"
          style={{
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {softSkills.map((s) => (
            <div
              key={s.title}
              className="flex-shrink-0 text-center p-6 rounded-xl"
              style={{
                width: 'calc(75vw)',
                scrollSnapAlign: 'center',
                background: 'var(--surface2)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <span className="text-2xl mb-2.5 block">{s.emoji}</span>
              <h4 className="text-sm font-semibold mb-1.5">{s.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {s.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {softSkills.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={softInView ? 'visible' : 'hidden'}
              className="text-center p-6 rounded-xl transition-all duration-300 cursor-default"
              style={{
                background: 'var(--surface2)',
                border: '1px solid transparent',
              }}
              whileHover={{
                borderColor: 'rgba(0,229,160,0.15)',
                scale: 1.03,
              }}
            >
              <span className="text-2xl mb-2.5 block">{s.emoji}</span>
              <h4 className="text-sm font-semibold mb-1.5">{s.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
