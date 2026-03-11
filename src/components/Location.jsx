import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiInstagram, FiClock } from 'react-icons/fi'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 px-6 bg-[#1A1614]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Encuéntranos</p>
          <h2
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-5xl md:text-6xl font-light text-[#F5EFE6]"
          >
            Nuestra
            <span className="italic text-[#C9A84C]"> Ubicación</span>
          </h2>
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="bg-[#0D0B0B] border border-[#C9A84C]/20 p-8 space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-[#C9A84C]" size={18} />
                </div>
                <div>
                  <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Dirección</p>
                  <p className="text-[#C4B89A] leading-relaxed">{siteConfig.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                  <FiPhone className="text-[#C9A84C]" size={18} />
                </div>
                <div>
                  <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Teléfono / WhatsApp</p>
                  <a
                    href={siteConfig.whatsapp}
                    className="text-[#F5EFE6] hover:text-[#C9A84C] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                  <FiInstagram className="text-[#C9A84C]" size={18} />
                </div>
                <div>
                  <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Instagram</p>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5EFE6] hover:text-[#C9A84C] transition-colors"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                  <FiClock className="text-[#C9A84C]" size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-2">Horario</p>
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between text-sm border-b border-[#C9A84C]/10 py-1.5 last:border-0">
                      <span className="text-[#C4B89A]">{h.day}</span>
                      <span className="text-[#F5EFE6]">{h.hours}</span>
                    </div>
                  ))}
                  <p className="text-[#C9A84C] text-xs mt-3 italic">{siteConfig.orderNote}</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 bg-[#C9A84C] text-[#0D0B0B] text-sm tracking-widest font-medium text-center hover:bg-[#E8C97A] transition-all duration-300 uppercase"
            >
              Escribirnos por WhatsApp
            </a>
          </motion.div>

          {/* Map + photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {/* Business photo */}
            <div className="relative overflow-hidden">
              <img
                src="/maps_photo_1.jpg"
                alt="Local Ramos Ash"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0B]/60 to-transparent" />
              <span className="absolute bottom-4 left-4 text-[#C9A84C] text-xs tracking-widest uppercase bg-[#0D0B0B]/80 px-3 py-1">
                Nuestro local
              </span>
            </div>

            {/* Embedded Map */}
            <div className="w-full h-64 bg-[#0D0B0B] border border-[#C9A84C]/20 overflow-hidden">
              <iframe
                title="Ubicación Ramos Ash"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15762.678917!2d-79.5167!3d8.9667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b8a2a68b71%3A0x83bf1614d7ef0e6d!2sPedregal%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
