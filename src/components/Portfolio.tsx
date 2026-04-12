import { useRef, useState, useCallback } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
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
  'linear-gradient(135deg, rgba(0,184,212,0.06), rgba(0,229,160,0.08))',
]

const CARD_WIDTH = 320
const CARD_GAP = 24

export default function Portfolio() {
  const sectionRef = useRef(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  const [current, setCurrent] = useState(0)
  const x = useMotionValue(0)

  const getOffset = useCallback((index: number) => {
    return -(index * (CARD_WIDTH + CARD_GAP))
  }, [])

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, stores.length - 1))
      setCurrent(clamped)
      animate(x, getOffset(clamped), { type: 'spring', stiffness: 300, damping: 35 })
    },
    [x, getOffset],
  )

  const opacity = useTransform(x, [getOffset(current) - 50, getOffset(current), getOffset(current) + 50], [0.6, 1, 0.6])
  void opacity

  const handleDragEnd = useCallback(
    (_: never, info: { offset: { x: number }; velocity: { x: number } }) => {
      const threshold = 60
      if (info.offset.x < -threshold || info.velocity.x < -300) {
        goTo(current + 1)
      } else if (info.offset.x > threshold || info.velocity.x > 300) {
        goTo(current - 1)
      } else {
        goTo(current)
      }
    },
    [current, goTo],
  )

  return (
    <section
      id="stores"
      ref={sectionRef}
      style={{
        padding: '100px 0',
        background: 'var(--surface)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{ padding: '0 60px' }}>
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

        <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="font-serif leading-tight"
            style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
          >
            Lojas <span style={{ color: 'var(--accent)' }}>VTEX</span> que desenvolvi
          </motion.h2>

          {/* Nav arrows */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex items-center gap-3"
          >
            <span className="text-xs font-mono" style={{ color: 'var(--text-dim)' }}>
              {String(current + 1).padStart(2, '0')} / {String(stores.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
                color: current === 0 ? 'var(--text-dim)' : 'var(--text)',
                background: 'transparent',
                cursor: current === 0 ? 'not-allowed' : 'pointer',
              }}
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => goTo(current + 1)}
              disabled={current === stores.length - 1}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                border: '1px solid rgba(0,229,160,0.3)',
                color: current === stores.length - 1 ? 'var(--text-dim)' : 'var(--accent)',
                background: current === stores.length - 1 ? 'transparent' : 'rgba(0,229,160,0.06)',
                cursor: current === stores.length - 1 ? 'not-allowed' : 'pointer',
              }}
              aria-label="Próximo"
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Carousel track */}
      <motion.div
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        style={{ paddingLeft: '24px' }}
      >
        <div ref={trackRef} style={{ overflow: 'visible', cursor: 'grab' }}>
          <motion.div
            drag="x"
            dragConstraints={{
              left: getOffset(stores.length - 1),
              right: 0,
            }}
            dragElastic={0.08}
            onDragEnd={handleDragEnd}
            style={{ x, display: 'flex', gap: `${CARD_GAP}px` }}
            whileDrag={{ cursor: 'grabbing' }}
          >
            {stores.map((store, i) => (
              <motion.div
                key={store.name}
                className="store-card rounded-2xl overflow-hidden relative flex-shrink-0"
                style={{
                  width: `${CARD_WIDTH}px`,
                  border: '1px solid rgba(255,255,255,0.06)',
                  background: 'var(--bg)',
                  opacity: i === current ? 1 : 0.55,
                  scale: i === current ? 1 : 0.97,
                  transition: 'opacity 0.3s, scale 0.3s',
                }}
              >
                {/* Thumbnail */}
                <div
                  className="flex items-center justify-center relative overflow-hidden"
                  style={{ height: '160px', background: gradients[i % gradients.length] }}
                >
                  <span
                    className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full z-10"
                    style={{
                      background: 'rgba(0,229,160,0.1)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(0,229,160,0.2)',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {store.platform}
                  </span>
                  <span
                    className="font-serif text-2xl tracking-widest z-10"
                    style={{ color: 'rgba(255,255,255,0.18)' }}
                  >
                    {store.logoText}
                  </span>
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, transparent 50%, var(--bg))' }}
                  />
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-bold leading-snug">{store.name}</h3>
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--text-dim)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visitar ${store.name}`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {store.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['React.js', 'JavaScript/TypeScript', 'CSS/SASS', 'Node.js/GraphQL'].map((tag) => (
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
          </motion.div>
        </div>
      </motion.div>

      {/* Dot indicators */}
      <motion.div
        custom={4}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex items-center justify-center gap-1.5 mt-8"
        style={{ padding: '0 60px' }}
      >
        {stores.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Ir para loja ${i + 1}`}
            style={{
              width: i === current ? '20px' : '6px',
              height: '6px',
              borderRadius: '3px',
              background: i === current ? 'var(--accent)' : 'var(--text-dim)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
      </motion.div>
    </section>
  )
}
