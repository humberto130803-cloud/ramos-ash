import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  return (
    <section id="catalogo" className="py-24 px-6 bg-[#1A1614]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Lo que ofrecemos</p>
          <h2
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-5xl md:text-6xl font-light text-[#F5EFE6]"
          >
            Nuestro <span className="italic text-[#C9A84C]">Catálogo</span>
          </h2>
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mt-6" />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-[#0D0B0B] cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-72">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B] via-[#0D0B0B]/20 to-transparent" />

                {/* Tag */}
                <span className="absolute top-4 left-4 bg-[#C9A84C] text-[#0D0B0B] text-[10px] tracking-widest px-3 py-1 uppercase font-medium">
                  {service.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-xl font-light text-[#F5EFE6] mb-2 group-hover:text-[#C9A84C] transition-colors"
                >
                  {service.title}
                </h3>
                <p className="text-[#C4B89A] text-sm leading-relaxed">{service.desc}</p>
              </div>

              {/* Bottom gold line on hover */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C9A84C] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#C4B89A] mb-6">
            ¿No encuentras lo que buscas? Cotiza un arreglo totalmente personalizado.
          </p>
          <a
            href="https://www.instagram.com/ramosash18"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 border border-[#C9A84C] text-[#C9A84C] text-sm tracking-widest hover:bg-[#C9A84C] hover:text-[#0D0B0B] transition-all duration-300 uppercase"
          >
            Ver más en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
