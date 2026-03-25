'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { SkullRose } from '@/components/svg/TattooSvgs'

const FRAME_CORNERS = [
  'top-0 left-0 border-t-2 border-l-2',
  'top-0 right-0 border-t-2 border-r-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen grid grid-cols-1 md:grid-cols-2 items-center overflow-hidden pt-16">
      <div className="absolute inset-0 perspective-[900px] overflow-hidden">
        <div className="grid-plane" />
      </div>

      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(120,120,120,0.1) 0%, transparent 70%)', top: '10%', left: '5%' }}
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(200,192,176,0.07) 0%, transparent 70%)', bottom: '20%', right: '8%' }}
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="relative z-10 px-6 sm:px-10 lg:px-20 py-20 md:py-0 flex flex-col gap-6">
        <motion.span
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}
          className="inline-block text-[.68rem] tracking-[.25em] uppercase text-white/50 border border-white/10 px-4 py-1.5 rounded-full w-fit"
        >
          Professional Tattoo Supply
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .1 }}
          className="font-bebas text-[clamp(4rem,10vw,9rem)] leading-[.88] tracking-[.03em]"
        >
          MASTER<br />YOUR<br />
          <span className="text-outline">CRAFT</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .2 }}
          className="text-[.88rem] text-white/45 leading-7 max-w-[320px]"
        >
          전문 타투이스트를 위한 프리미엄 용품.<br />
          머신·잉크·니들·애프터케어까지.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .3 }}
          className="flex flex-wrap gap-3"
        >
          <Link href="/products" className="inline-flex items-center gap-2 bg-[#f5f3f0] text-black text-[.75rem] tracking-[.14em] uppercase font-semibold px-7 py-3.5 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,255,255,.1)] transition-all duration-200">
            Shop Now →
          </Link>
          <Link href="#flash" className="inline-flex items-center gap-2 bg-transparent text-white border border-white/20 text-[.75rem] tracking-[.14em] uppercase px-7 py-3.5 hover:bg-white/5 hover:border-white/40 transition-all duration-200">
            Flash 보기
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}
        className="relative z-10 hidden md:flex items-center justify-center h-full min-h-[500px]"
      >
        <div className="relative w-[360px] h-[460px]">
          {FRAME_CORNERS.map((c, i) => (
            <span key={i} className={`absolute w-5 h-5 border-white/40 ${c}`} />
          ))}
          <div className="absolute inset-0 border border-white/8" />
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#181818] to-[#111] overflow-hidden">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ filter: 'drop-shadow(0 0 28px rgba(201,192,176,.18))' }}
            >
              <SkullRose size={290} />
            </motion.div>
          </div>
        </div>
        <span className="absolute right-6 bottom-24 text-[.58rem] tracking-[.3em] uppercase text-white/30 [writing-mode:vertical-rl]">
          Tattoo Supply Store
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-6 sm:left-20 flex items-center gap-3 text-white/30 text-[.62rem] tracking-[.2em] uppercase z-10"
      >
        <motion.div
          className="w-12 h-px bg-gradient-to-r from-white/30 to-transparent"
          animate={{ scaleX: [1, .5, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        Scroll
      </motion.div>
    </section>
  )
}
