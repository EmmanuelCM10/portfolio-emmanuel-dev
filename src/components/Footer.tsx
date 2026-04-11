export default function Footer() {
  return (
    <footer
      className="flex flex-col md:flex-row items-center justify-between gap-3 px-10 py-10"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.04)',
        color: 'var(--text-dim)',
        fontSize: '0.75rem',
      }}
    >
      <span>© 2026 Emmanuel Meireles. Todos os direitos reservados.</span>
      <span>Barueri, SP — Brasil</span>
    </footer>
  )
}
