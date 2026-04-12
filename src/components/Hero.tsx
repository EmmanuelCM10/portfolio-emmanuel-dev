import { motion } from 'framer-motion'
import { ArrowRight, MessageSquare } from 'lucide-react'

const stats = [
  { number: '4+', label: 'Anos de experiência' },
  { number: '70+', label: 'Lojas VTEX' },
  { number: '3', label: 'Empresas' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden" style={{ padding: '120px 24px 80px' }}>
      {/* Orb */}
      <div className="orb hidden lg:block" />

      <div className="max-w-3xl relative z-10">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium tracking-widest uppercase mb-8"
          style={{
            background: 'var(--surface2)',
            border: '1px solid rgba(0,229,160,0.15)',
            color: 'var(--accent)',
          }}
        >
          <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-current" />
          Disponível para projetos
        </motion.div>

        {/* Heading */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif leading-[1.05] mb-6 tracking-tight"
          style={{ fontSize: 'clamp(3rem,7vw,5.5rem)', letterSpacing: '-2px' }}
        >
          Emmanuel
          <br />
          Meireles
          <br />
          <span className="relative inline-block" style={{ color: 'var(--accent)' }}>
            Desenvolvedor Front-End
            <span
              className="absolute bottom-1 left-0 right-0 rounded-sm"
              style={{ height: '3px', background: 'var(--accent)', opacity: 0.3 }}
            />
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-lg max-w-xl mb-10 font-light leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
        >
          Transformo layouts em experiências de e-commerce de alta performance. +4 anos
          construindo lojas VTEX que convertem, com React, TypeScript e obsessão por cada
          pixel.
        </motion.p>

        {/* Stats */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-10 mb-12"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div
                className="font-serif leading-none"
                style={{ fontSize: '2.8rem', color: 'var(--accent)' }}
              >
                {s.number}
              </div>
              <div
                className="text-xs uppercase tracking-widest mt-1 font-medium"
                style={{ color: 'var(--text-dim)' }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#stores"
            className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full text-sm font-semibold transition-all duration-300 group"
            style={{ background: 'var(--accent)', color: 'var(--bg)' }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--glow)'
              ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
              ;(e.currentTarget as HTMLElement).style.transform = 'none'
            }}
          >
            Ver Portfólio
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full text-sm font-medium transition-all duration-300"
            style={{ border: '1px solid var(--text-dim)', color: 'var(--text)' }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'
              ;(e.currentTarget as HTMLElement).style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--text-dim)'
              ;(e.currentTarget as HTMLElement).style.color = 'var(--text)'
            }}
          >
            <MessageSquare size={16} />
            Contato
          </a>
        </motion.div>
      </div>
    </section>
  )
}
