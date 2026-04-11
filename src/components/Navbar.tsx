import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mail } from 'lucide-react'

const navLinks = [
  { href: '#experience', label: 'Experiência' },
  { href: '#skills', label: 'Skills' },
  { href: '#stores', label: 'Portfólio' },
  { href: '#certifications', label: 'Formação' },
  { href: '#contact', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'px-6 md:px-10 py-4 md:py-5' : 'px-6 md:px-10 py-5 md:py-6'
      }`}
      style={{
        backdropFilter: 'blur(20px)',
        background: 'rgba(10,10,15,0.75)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Logo */}
      <a href="#" className="flex items-baseline gap-2 group">
        <span
          className="font-serif text-2xl leading-none tracking-tight"
          style={{ color: 'var(--accent)' }}
        >
          EM
        </span>
        <span
          className="font-sans text-xs font-light tracking-widest uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          DEV
        </span>
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-xs font-medium tracking-widest uppercase transition-colors duration-300"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="mailto:emmanuel.meireles30@gmail.com"
        className="hidden md:inline-flex items-center gap-2 text-xs font-semibold tracking-wide px-6 py-2.5 rounded-full transition-all duration-300"
        style={{ background: 'var(--accent)', color: 'var(--bg)' }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(0,229,160,0.35)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
          ;(e.currentTarget as HTMLElement).style.transform = 'none'
        }}
      >
        <Mail size={14} />
        Fale Comigo
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden p-2 rounded-lg transition-colors"
        style={{ color: 'var(--text)' }}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 md:hidden"
            style={{
              background: 'var(--surface)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <ul className="flex flex-col px-6 py-4 gap-4 list-none">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block text-sm font-medium py-1"
                    style={{ color: 'var(--text-muted)' }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:emmanuel.meireles30@gmail.com"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-5 py-2.5 rounded-full"
                  style={{ background: 'var(--accent)', color: 'var(--bg)' }}
                  onClick={() => setMenuOpen(false)}
                >
                  <Mail size={14} />
                  Fale Comigo
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
