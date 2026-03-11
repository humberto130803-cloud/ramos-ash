import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative h-[100dvh] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Parallax background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 scale-110"
      >
        <img
          src="/post_7.jpg"
          alt="Ramo floral Ramos Ash"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0B0B]/70 via-[#0D0B0B]/40 to-[#0D0B0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B0B]/60 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-24 h-px bg-[#C9A84C] mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm tracking-[0.5em] text-[#C9A84C] uppercase mb-4"
        >
          Floristería en Pedregal, Panamá
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontFamily: 'var(--font-heading)' }}
          className="text-6xl md:text-8xl lg:text-9xl font-light text-[#F5EFE6] leading-none mb-4"
        >
          Ramos
          <span className="block italic text-[#C9A84C]">Ash</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-lg md:text-xl text-[#C4B89A] max-w-md mb-10 leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Arreglos florales hechos con alma para tus momentos más especiales
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#catalogo"
            className="px-8 py-4 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium hover:bg-[#E8C97A] transition-all duration-300 uppercase"
          >
            Ver Catálogo
          </a>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-[#F5EFE6]/40 text-[#F5EFE6] text-sm tracking-widest hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300 uppercase"
          >
            Cotizar por WhatsApp
          </a>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-24 h-px bg-[#C9A84C] mt-8"
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.4em] text-[#C4B89A] uppercase">Desliza</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-10 bg-gradient-to-b from-[#C9A84C] to-transparent"
        />
      </motion.div>
    </section>
  )
}
