import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { stores } from '../data/stores'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

const gradients = [
  'linear-gradient(135deg, rgba(0,229,160,0.08), rgba(0,184,212,0.05))',
  'linear-gradient(135deg, rgba(124,77,255,0.08), rgba(0,229,160,0.05))',
  'linear-gradient(135deg, rgba(0,184,212,0.08), rgba(124,77,255,0.05))',
  'linear-gradient(135deg, rgba(0,229,160,0.06), rgba(124,77,255,0.08))',
]

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="stores"
      ref={ref}
      style={{
        padding: '100px 60px',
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
        Portfólio
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="font-serif mb-14 leading-tight"
        style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
      >
        Lojas <span style={{ color: 'var(--accent)' }}>VTEX</span> que desenvolvi
      </motion.h2>

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        {stores.map((store, i) => (
          <motion.div
            key={store.name}
            custom={i + 2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="store-card rounded-2xl overflow-hidden relative"
            style={{
              border: '1px solid rgba(255,255,255,0.06)',
              background: 'var(--bg)',
            }}
          >
            {/* Thumbnail */}
            <div
              className="h-48 flex items-center justify-center relative overflow-hidden"
              style={{ background: gradients[i % gradients.length] }}
            >
              {/* Platform badge */}
              <span
                className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full z-10"
                style={{
                  background: 'rgba(0,229,160,0.1)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(0,229,160,0.2)',
                  letterSpacing: '0.5px',
                }}
              >
                {store.platform}
              </span>

              {/* Logo text */}
              <span
                className="font-serif text-3xl tracking-widest z-10"
                style={{ color: 'rgba(255,255,255,0.2)' }}
              >
                {store.logoText}
              </span>

              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 50%, var(--bg))' }}
              />
            </div>

            {/* Info */}
            <div className="p-7">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="text-base font-bold">{store.name}</h3>
                {store.url && (
                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors mt-0.5"
                    style={{ color: 'var(--text-dim)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
                    aria-label={`Visitar ${store.name}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                {store.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {store.stack.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2.5 py-1 rounded-md"
                    style={{
                      background: 'rgba(0,184,212,0.08)',
                      color: 'var(--accent2)',
                      border: '1px solid rgba(0,184,212,0.1)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
