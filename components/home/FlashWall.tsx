'use client'

import { motion } from 'framer-motion'
import { FLASH_DESIGNS } from '@/components/svg/TattooSvgs'

export default function FlashWall() {
  return (
    <section id="flash" className="py-24 px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-[.68rem] tracking-[.28em] uppercase text-white/40 mb-2"
      >
        Tattoo Flash
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .05 }}
        className="font-bebas text-[clamp(2.4rem,5vw,4.5rem)] tracking-[.06em] mb-10"
      >
        FLASH DESIGNS
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-white/5">
        {FLASH_DESIGNS.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="group relative bg-[#161616] aspect-square flex items-center justify-center cursor-pointer overflow-hidden"
          >
            <motion.div
              className="[filter:drop-shadow(0_0_0px_rgba(201,192,176,0))] group-hover:[filter:drop-shadow(0_0_16px_rgba(201,192,176,0.35))] transition-all duration-300"
              whileHover={{ scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {item.svg}
            </motion.div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pt-6 pb-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0">
              <span className="text-[.6rem] tracking-[.12em] uppercase text-white/60">{item.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
