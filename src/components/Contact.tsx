import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, Linkedin } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

const contactLinks = [
  {
    icon: <Mail size={20} />,
    label: 'emmanuel.meireles30@gmail.com',
    href: 'mailto:emmanuel.meireles30@gmail.com',
  },
  {
    icon: <Phone size={20} />,
    label: '(11) 95959-7114',
    href: 'https://wa.me/5511959597114',
    external: true,
  },
  {
    icon: <Linkedin size={20} />,
    label: 'linkedin.com/in/emmanuelmeireles',
    href: 'https://www.linkedin.com/in/emmanuel-meireles/',
    external: true,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} style={{ padding: '20px 24px', textAlign: 'center' }}>
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex items-center justify-center gap-3 mb-3"
        style={{ fontSize: '0.7rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '3px', fontWeight: 600 }}
      >
        <span style={{ width: '24px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
        Vamos conversar
        <span style={{ width: '24px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="font-serif mb-10 leading-tight"
        style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', letterSpacing: '-1px' }}
      >
        Entre em <span style={{ color: 'var(--accent)' }}>Contato</span>
      </motion.h2>

      <motion.div
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="contact-glow relative overflow-hidden max-w-xl mx-auto rounded-3xl px-6 py-10 md:px-12 md:py-16"
        style={{
          background: 'var(--surface)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="relative z-10">
          <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
            Interessado em trabalhar junto ou tem um projeto VTEX em mente?
            <br />
            Vamos trocar uma ideia!
          </p>

          <div className="flex flex-col gap-4">
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.href}
                custom={i + 3}
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 px-4 py-4 rounded-xl text-sm transition-all duration-300 text-left min-w-0 overflow-hidden"
                style={{ background: 'var(--surface2)', color: 'var(--text)' }}
                whileHover={{
                  background: 'rgba(0,229,160,0.08)',
                  x: 4,
                }}
              >
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(0,229,160,0.1)', color: 'var(--accent)' }}
                >
                  {link.icon}
                </span>
                <span className="truncate min-w-0">{link.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
