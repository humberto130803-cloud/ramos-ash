import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { FiStar } from 'react-icons/fi'

export default function Reviews() {
  return (
    <section className="py-24 px-6 bg-[#0D0B0B] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 border border-[#C9A84C] rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 border border-[#C9A84C] rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#C9A84C] text-xs tracking-[0.5em] uppercase mb-3">Lo que dicen</p>
          <h2
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-5xl md:text-6xl font-light text-[#F5EFE6]"
          >
            Clientes
            <span className="italic text-[#C9A84C]"> felices</span>
          </h2>
          <div className="w-16 h-px bg-[#C9A84C] mx-auto mt-6" />
        </motion.div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#1A1614] border border-[#C9A84C]/15 p-6 relative"
            >
              {/* Quote mark */}
              <span
                style={{ fontFamily: 'var(--font-heading)' }}
                className="absolute top-4 right-6 text-6xl text-[#C9A84C]/20 font-light leading-none select-none"
              >
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, j) => (
                  <FiStar key={j} className="fill-[#C9A84C] text-[#C9A84C]" size={14} />
                ))}
              </div>

              <p className="text-[#C4B89A] text-sm leading-relaxed mb-6 italic">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/20 flex items-center justify-center">
                  <span className="text-[#C9A84C] text-sm font-medium">{review.name[0]}</span>
                </div>
                <span className="text-[#F5EFE6] text-sm font-medium">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
