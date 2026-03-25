'use client'

import Link from 'next/link'
import { useCartStore } from '@/lib/store'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Search, Heart, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '/products', label: 'Shop' },
  { href: '/products?cat=machines', label: 'Machines' },
  { href: '/products?cat=inks', label: 'Inks' },
  { href: '/products?cat=needles', label: 'Needles' },
  { href: '/products?cat=aftercare', label: 'Care' },
]

const ICON_BTN_CLS = "relative group flex items-center justify-center w-10 h-10 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200"

export default function Header() {
  const count = useCartStore(s => s.items.reduce((n, i) => n + i.quantity, 0))
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartBump, setCartBump] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (count === 0) return
    setCartBump(true)
    const t = setTimeout(() => setCartBump(false), 400)
    return () => clearTimeout(t)
  }, [count])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between">
        <Link href="/" className="font-bebas text-2xl tracking-[.15em] text-white hover:opacity-80 transition-opacity">
          INK<span className="text-white/40">BLACK</span>
        </Link>

        <nav className="hidden md:flex gap-7">
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} className="text-[.72rem] tracking-[.12em] uppercase text-white/50 hover:text-white transition-colors duration-200">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <IconBtn tooltip="검색" href="/products"><Search size={17} /></IconBtn>
          <IconBtn tooltip="찜 목록"><Heart size={17} /></IconBtn>

          <Link href="/cart" className={ICON_BTN_CLS}>
            <motion.div animate={cartBump ? { scale: [1, 1.4, 0.9, 1] } : {}} transition={{ duration: 0.35 }}>
              <ShoppingCart size={17} />
            </motion.div>
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white text-black text-[.55rem] font-bold flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
            <Tooltip>장바구니</Tooltip>
          </Link>

          <button
            className="md:hidden flex items-center justify-center w-10 h-10 text-white/50 hover:text-white"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-t border-white/5 overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-4">
              {NAV_LINKS.map(l => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                  className="text-[.85rem] tracking-[.12em] uppercase text-white/60 hover:text-white py-2 border-b border-white/5 transition-colors">
                  {l.label}
                </Link>
              ))}
              <Link href="/cart" onClick={() => setMobileOpen(false)}
                className="text-[.85rem] tracking-[.12em] uppercase text-white/60 hover:text-white py-2 transition-colors flex items-center gap-2">
                장바구니 {count > 0 && <span className="text-[.65rem] bg-white text-black px-1.5 py-0.5 rounded-full">{count}</span>}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Tooltip({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute bottom-[-28px] left-1/2 -translate-x-1/2 text-[.6rem] tracking-wide whitespace-nowrap bg-zinc-900/95 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
      {children}
    </span>
  )
}

function IconBtn({ children, tooltip, href }: { children: React.ReactNode; tooltip: string; href?: string }) {
  if (href) return <Link href={href} className={ICON_BTN_CLS}>{children}<Tooltip>{tooltip}</Tooltip></Link>
  return <button className={ICON_BTN_CLS}>{children}<Tooltip>{tooltip}</Tooltip></button>
}
