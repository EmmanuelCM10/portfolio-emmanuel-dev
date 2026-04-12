import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" ref={ref} style={{ padding: '50px 24px' }}>
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex items-center gap-3 mb-3"
        style={{ fontSize: '0.7rem', color: 'var(--accent3)', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
      >
        <span style={{ width: '24px', height: '1px', background: 'var(--accent3)', display: 'inline-block' }} />
        Formação
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="font-serif mb-14 leading-tight"
        style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
      >
        Certificações &{' '}
        <span style={{ color: 'var(--accent3)' }}>Educação</span>
      </motion.h2>

      <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            custom={i + 2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex items-start gap-4 p-7 rounded-xl transition-all duration-300"
            style={{
              background: 'var(--surface)',
              border: '1px solid rgba(255,255,255,0.04)',
            }}
            whileHover={{ borderColor: 'rgba(124,77,255,0.25)' }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: 'rgba(124,77,255,0.1)' }}
            >
              {cert.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold mb-1 leading-snug">{cert.title}</h4>
              <p className="text-xs" style={{ color: 'var(--text-dim)' }}>{cert.institution}</p>
            </div>
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 mt-0.5 transition-colors"
              style={{ color: 'var(--text-dim)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent3)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
              aria-label={`Ver certificado: ${cert.title}`}
            >
              <ExternalLink size={15} />
            </a>
          </motion.div>
        ))}
      </div>

      <motion.p
        custom={certifications.length + 2}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="mt-8 text-center text-xs"
        style={{ color: 'var(--text-dim)' }}
      >
        + 33 cursos complementares em Alura, Origamid e Udemy
      </motion.p>
    </section>
  )
}
