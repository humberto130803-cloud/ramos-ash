import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)
  const photos = siteConfig.gallery

  const prev = () => setLightbox((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setLightbox((i) => (i + 1) % photos.length)

  return (
    <section id="galeria" className="py-24 px-6 bg-[#0D0B0B]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Nuestra galería</p>
          <h2
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-5xl md:text-6xl font-light text-[#F5EFE6]"
          >
            Cada arreglo,
            <span className="italic text-[#C9A84C]"> una obra</span>
          </h2>
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mt-6" />
        </motion.div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden cursor-pointer group ${
                i === 0 ? 'col-span-2 md:col-span-1 row-span-2' :
                i === 4 ? 'col-span-2 md:col-span-1' : ''
              }`}
              onClick={() => setLightbox(i)}
            >
              <img
                src={src}
                alt={`Arreglo floral ${i + 1}`}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  i === 0 ? 'h-[400px] md:h-full' : 'h-48 md:h-56'
                }`}
              />
              <div className="absolute inset-0 bg-[#0D0B0B]/0 group-hover:bg-[#0D0B0B]/40 transition-all duration-500 flex items-center justify-center">
                <span className="text-[#C9A84C] text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-[#C9A84C] px-4 py-2">
                  Ver
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-[#C4B89A] mb-2 text-sm">
            Más de 962 publicaciones te esperan en nuestro Instagram
          </p>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#C9A84C] hover:text-[#E8C97A] transition-colors text-sm tracking-widest"
          >
            <span>Seguir @ramosash18</span>
            <span>→</span>
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D0B0B]/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightbox]}
                alt="Arreglo floral"
                className="w-full max-h-[80vh] object-contain"
              />

              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 text-[#F5EFE6] hover:text-[#C9A84C] transition-colors"
              >
                <FiX size={28} />
              </button>

              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F5EFE6] hover:text-[#C9A84C] transition-colors"
              >
                <FiChevronLeft size={32} />
              </button>

              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F5EFE6] hover:text-[#C9A84C] transition-colors"
              >
                <FiChevronRight size={32} />
              </button>

              <p className="text-center text-[#C4B89A] text-xs mt-3 tracking-widest">
                {lightbox + 1} / {photos.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
