'use client'

import { motion } from 'framer-motion'

const STATS = [
  { num: '3,200+', label: '누적 고객' },
  { num: '500+',   label: '취급 상품' },
  { num: '48H',    label: '빠른 배송' },
  { num: '99%',    label: '고객 만족도' },
]

export default function Stats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 mx-4 sm:mx-8 lg:mx-16 my-16">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * .08 }}
          className="bg-[#0d0d0d] py-10 px-6 text-center"
        >
          <span className="font-bebas text-[2.8rem] tracking-[.06em] block">{s.num}</span>
          <p className="text-[.68rem] tracking-[.15em] uppercase text-white/40 mt-1">{s.label}</p>
        </motion.div>
      ))}
    </div>
  )
}
