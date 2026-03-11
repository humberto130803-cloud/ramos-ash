import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiInstagram } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Ramos con Billetes', href: '#billetes' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Precios', href: '#precios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0D0B0B]/95 backdrop-blur-md shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex flex-col leading-none group">
          <span
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-2xl font-light tracking-widest text-[#C9A84C] group-hover:text-[#E8C97A] transition-colors"
          >
            RAMOS
          </span>
          <span
            style={{ fontFamily: 'var(--font-body)' }}
            className="text-[10px] tracking-[0.4em] text-[#C4B89A] uppercase"
          >
            ASH
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-wider text-[#C4B89A] hover:text-[#C9A84C] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4B89A] hover:text-[#C9A84C] transition-colors"
          >
            <FiInstagram size={20} />
          </a>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-[#C9A84C] text-[#C9A84C] text-sm tracking-widest hover:bg-[#C9A84C] hover:text-[#0D0B0B] transition-all duration-300"
          >
            Cotizar
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#C9A84C]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#0D0B0B]/98 border-t border-[#C9A84C]/20 px-6 py-6 flex flex-col gap-5"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[#C4B89A] hover:text-[#C9A84C] tracking-wider transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-5 py-3 border border-[#C9A84C] text-[#C9A84C] text-sm tracking-widest text-center hover:bg-[#C9A84C] hover:text-[#0D0B0B] transition-all duration-300"
            >
              Cotizar por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
