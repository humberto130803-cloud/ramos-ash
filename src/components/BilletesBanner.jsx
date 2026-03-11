import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function BilletesBanner() {
  return (
    <section
      id="billetes"
      className="relative py-32 px-6 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/post_1.jpg"
          alt="Ramos con billetes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0B0B]/95 via-[#0D0B0B]/80 to-[#0D0B0B]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B] via-transparent to-[#0D0B0B]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#C9A84C] text-[#0D0B0B] text-[10px] tracking-[0.4em] px-4 py-2 uppercase font-medium mb-6">
              Producto Estrella
            </span>

            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-5xl md:text-6xl font-light text-[#F5EFE6] leading-tight mb-6"
            >
              Ramos con
              <span className="block italic text-[#C9A84C]">Billetes 💵</span>
            </h2>

            <div className="w-12 h-px bg-[#C9A84C] mb-6" />

            <p className="text-[#C4B89A] text-lg leading-relaxed mb-4">
              El regalo más original y sorprendente de Panamá. Elige la denominación de los billetes
              y nosotros creamos un arreglo floral único que combina lo bello con lo útil.
            </p>

            <p className="text-[#C4B89A] leading-relaxed mb-8">
              Disponible en nuestro <strong className="text-[#C9A84C]">Catálogo 2026</strong>.
              Pedidos con mínimo <strong className="text-[#F5EFE6]">24 horas de anticipación</strong>,
              de lunes a jueves.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: 'Denominación', value: 'A tu elección' },
                { label: 'Disponibilidad', value: 'Lun – Jue' },
                { label: 'Anticipación', value: 'Mín. 24 hrs' },
                { label: 'Entrega', value: 'Local o domicilio' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="bg-[#1A1614]/80 border border-[#C9A84C]/20 p-4 backdrop-blur-sm"
                >
                  <p className="text-[#C9A84C] text-[10px] tracking-widest uppercase mb-1">{item.label}</p>
                  <p className="text-[#F5EFE6] font-medium">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium hover:bg-[#E8C97A] transition-all duration-300 uppercase"
            >
              Pedir el mío ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
