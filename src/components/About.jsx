import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section className="py-24 px-6 bg-[#0D0B0B]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              <img
                src="/post_8.jpg"
                alt="Ramos Ash - Floristería"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B]/60 to-transparent" />
            </div>
            {/* Gold accent frame */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-[#C9A84C]/30 pointer-events-none" />
            <div className="absolute -top-4 -left-4 w-20 h-20 border border-[#C9A84C]/20 pointer-events-none" />

            {/* Badge */}
            <div className="absolute bottom-8 left-8 bg-[#0D0B0B]/90 border border-[#C9A84C]/40 px-6 py-4 backdrop-blur-sm">
              <p style={{ fontFamily: 'var(--font-heading)' }} className="text-[#C9A84C] text-3xl font-light">
                962
              </p>
              <p className="text-[#C4B89A] text-xs tracking-widest uppercase">Publicaciones</p>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-3">Nuestra historia</p>
              <h2
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-5xl md:text-6xl font-light text-[#F5EFE6] leading-tight"
              >
                Flores con
                <span className="italic text-[#C9A84C]"> propósito</span>
              </h2>
            </div>

            <div className="w-12 h-px bg-[#C9A84C]" />

            <p className="text-[#C4B89A] leading-relaxed text-lg">
              En <strong className="text-[#F5EFE6]">Ramos Ash</strong> creemos que cada flor cuenta una historia.
              Somos una floristería local en Pedregal, Panamá, especializada en arreglos personalizados
              que celebran los momentos que más importan.
            </p>

            <p className="text-[#C4B89A] leading-relaxed">
              Desde un sencillo ramo de rosas hasta nuestros exclusivos <strong className="text-[#C9A84C]">ramos con billetes</strong>,
              diseñamos cada arreglo con dedicación y creatividad. Porque mereces algo tan especial
              como la persona que lo recibirá.
            </p>

            {/* Hours */}
            <div className="bg-[#1A1614] border border-[#C9A84C]/20 p-6 mt-2">
              <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-4">Horario de atención</p>
              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-[#C9A84C]/10 pb-2 last:border-0">
                    <span className="text-[#C4B89A] text-sm">{h.day}</span>
                    <span className="text-[#F5EFE6] text-sm font-medium">{h.hours}</span>
                  </div>
                ))}
              </div>
              <p className="text-[#C9A84C] text-xs mt-4 italic">{siteConfig.orderNote}</p>
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start px-8 py-3 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium hover:bg-[#E8C97A] transition-all duration-300 uppercase"
            >
              Hacer un pedido
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
