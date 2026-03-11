import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FiCheck } from 'react-icons/fi'

export default function PriceTable() {
  return (
    <section id="precios" className="py-24 px-6 bg-[#1A1614]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="/post_2.jpg"
              alt="Catálogo de rosas eternas"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/60 to-transparent" />
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-[#C9A84C]/30" />
          </motion.div>

          {/* Right - price table */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Precios referenciales</p>
            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-5xl font-light text-[#F5EFE6] leading-tight mb-4"
            >
              Rosas
              <span className="italic text-[#C9A84C]"> Eternas</span>
            </h2>
            <div className="w-12 h-px bg-[#C9A84C] mb-6" />
            <p className="text-[#C4B89A] mb-8 leading-relaxed">
              Nuestras rosas conservadas son tratadas para mantener su belleza durante años.
              Un regalo que perdura tanto como el amor.
            </p>

            {/* Table */}
            <div className="border border-[#C9A84C]/20 divide-y divide-[#C9A84C]/10">
              {siteConfig.rosaEternaPrecios.map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center justify-between px-6 py-4 hover:bg-[#C9A84C]/5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FiCheck className="text-[#C9A84C] shrink-0" size={14} />
                    <span className="text-[#C4B89A] text-sm">{row.producto}</span>
                  </div>
                  <span
                    style={{ fontFamily: 'var(--font-heading)' }}
                    className="text-[#C9A84C] text-xl font-light"
                  >
                    {row.precio}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="text-[#C4B89A] text-xs mt-4 italic">
              * Precios referenciales. El precio final depende del diseño y complementos elegidos.
            </p>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 px-8 py-3 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium hover:bg-[#E8C97A] transition-all duration-300 uppercase"
            >
              Cotizar mi arreglo
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
