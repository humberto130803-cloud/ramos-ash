import { FiInstagram, FiPhone, FiMapPin } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#0D0B0B] border-t border-[#C9A84C]/15 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-3xl font-light tracking-widest text-[#C9A84C]"
              >
                RAMOS
              </span>
              <span
                style={{ fontFamily: 'var(--font-body)' }}
                className="block text-[10px] tracking-[0.5em] text-[#C4B89A] uppercase"
              >
                ASH
              </span>
            </div>
            <p className="text-[#C4B89A] text-sm leading-relaxed max-w-xs">
              Floristería en Pedregal, Panamá. Arreglos florales personalizados para tus momentos especiales.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-5">Navegación</p>
            <nav className="space-y-3">
              {[
                { label: 'Catálogo', href: '#catalogo' },
                { label: 'Ramos con Billetes', href: '#billetes' },
                { label: 'Galería', href: '#galeria' },
                { label: 'Precios', href: '#precios' },
                { label: 'Contacto', href: '#contacto' },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-[#C4B89A] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-5">Contacto</p>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <FiMapPin className="text-[#C9A84C] mt-0.5 shrink-0" size={14} />
                <p className="text-[#C4B89A] text-sm leading-relaxed">{siteConfig.address}</p>
              </div>
              <div className="flex gap-3 items-center">
                <FiPhone className="text-[#C9A84C] shrink-0" size={14} />
                <a href={siteConfig.whatsapp} className="text-[#C4B89A] text-sm hover:text-[#C9A84C] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <FiInstagram className="text-[#C9A84C] shrink-0" size={14} />
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C4B89A] text-sm hover:text-[#C9A84C] transition-colors"
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="h-px bg-[#C9A84C]/20 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#C4B89A]">
          <p>© {new Date().getFullYear()} Ramos Ash. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E8C97A] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
