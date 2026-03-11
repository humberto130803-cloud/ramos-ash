import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-32 px-6 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/post_5.jpg" alt="Arreglo floral" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0D0B0B]/88" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mb-8" />
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-4">
            ¿Lista para sorprender?
          </p>
          <h2
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-5xl md:text-6xl lg:text-7xl font-light text-[#F5EFE6] leading-tight mb-6"
          >
            Crea tu arreglo
            <span className="block italic text-[#C9A84C]">perfecto hoy</span>
          </h2>
          <p className="text-[#C4B89A] text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Cada flor, cada detalle, diseñado especialmente para ti. Escríbenos y hagamos realidad
            el arreglo que tienes en mente.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium hover:bg-[#E8C97A] transition-all duration-300 uppercase"
            >
              Cotizar por WhatsApp
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-[#F5EFE6]/40 text-[#F5EFE6] text-sm tracking-widest hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300 uppercase"
            >
              Ver Instagram
            </a>
          </div>

          <div className="w-16 h-px bg-[#C9A84C] mx-auto mt-10" />
        </motion.div>
      </div>
    </section>
  )
}
