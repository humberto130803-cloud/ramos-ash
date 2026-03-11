import { motion } from 'framer-motion'
import { FiClock, FiStar, FiHeart, FiMapPin } from 'react-icons/fi'

const items = [
  { icon: FiHeart, text: 'Arreglos 100% personalizados' },
  { icon: FiStar, text: 'Calidad premium garantizada' },
  { icon: FiClock, text: 'Pedidos con 24 hrs de anticipación' },
  { icon: FiMapPin, text: 'Retiro en local o entrega a domicilio' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#C9A84C] py-4 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3 justify-center"
            >
              <item.icon className="text-[#0D0B0B] shrink-0" size={16} />
              <span className="text-[#0D0B0B] text-xs tracking-wide font-medium text-center">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
