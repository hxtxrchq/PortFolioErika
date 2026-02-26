import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Casos', href: '#portafolio' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on nav click
  const handleNavClick = () => setMobileOpen(false)

  return (
    <>
      <motion.header
        animate={{ height: scrolled ? 48 : 60 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 overflow-hidden border-b border-black/10 bg-paper"
      >
        <div className="layout flex h-full items-center justify-between gap-4">
          {/* MARCA — izquierda */}
          <a
            href="#inicio"
            className="shrink-0 text-[13px] font-semibold uppercase tracking-[0.22em] text-ink"
          >
            Erika<span className="ml-[3px] text-signature">●</span>
          </a>

          {/* NAV — centrado desktop */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link text-[11px] uppercase tracking-[0.17em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA — derecha desktop */}
          <motion.a
            href="#contacto"
            whileHover={{ y: -1 }}
            className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink underline decoration-signature decoration-1 underline-offset-4 md:inline-block"
          >
            Agendar
          </motion.a>

          {/* HAMBURGER — mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
            className="ml-auto flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block h-px w-5 bg-ink origin-center transition-all"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-px w-5 bg-ink"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block h-px w-5 bg-ink origin-center"
            />
          </button>
        </div>
      </motion.header>

      {/* SLIDE-IN MENU — mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm"
            />
            <motion.nav
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-50 flex h-full w-[min(80vw,320px)] flex-col gap-1 bg-paper px-6 py-8 shadow-xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-[13px] font-semibold uppercase tracking-[0.22em]">
                  Erika<span className="ml-[3px] text-signature">●</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="text-xl text-ink/60"
                >
                  ✕
                </button>
              </div>

              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="border-b border-black/10 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink transition hover:text-signature"
                >
                  {item.label}
                </motion.a>
              ))}

              <a
                href="#contacto"
                onClick={handleNavClick}
                className="mt-6 btn-primary self-start"
              >
                <span>Agendar consultoría</span>
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
