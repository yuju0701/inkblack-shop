'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ProductSvg } from '@/components/svg/TattooSvgs'

const CATS = [
  { id: 'machines',  label: 'Machines',  count: 48,  svgKey: 'machine' },
  { id: 'inks',      label: 'Inks',      count: 124, svgKey: 'ink' },
  { id: 'needles',   label: 'Needles',   count: 96,  svgKey: 'needle' },
  { id: 'aftercare', label: 'Aftercare', count: 35,  svgKey: 'aftercare' },
]

export default function CategorySection() {
  return (
    <section className="bg-[#f0eeeb] py-24 px-4 sm:px-8 lg:px-16">
      <div className="max-w-[1300px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-[.68rem] tracking-[.28em] uppercase text-black/40 mb-2"
        >카테고리</motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .05 }}
          className="font-bebas text-[clamp(2.4rem,5vw,4.5rem)] tracking-[.06em] text-black mb-10"
        >SHOP BY CATEGORY</motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATS.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * .07 }}
              whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,0,0,.12)' }}
            >
              <Link
                href={`/products?cat=${cat.id}`}
                className="relative bg-white border border-black/8 p-6 flex flex-col cursor-pointer group overflow-hidden block"
              >
                <div className="mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
                  <ProductSvg type={cat.svgKey} size={52} />
                </div>
                <p className="font-bebas text-[1.45rem] tracking-[.08em] text-black mb-1">{cat.label}</p>
                <p className="text-[.68rem] tracking-[.1em] uppercase text-black/40">{cat.count} Products</p>
                <span className="absolute top-4 right-4 text-black/20 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">↗</span>
                {/* bottom line */}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-black group-hover:w-full transition-all duration-400" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
