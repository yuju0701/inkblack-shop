'use client'

import { useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useCartStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { ProductSvg } from '@/components/svg/TattooSvgs'
import { toast } from 'sonner'
import type { Product } from '@/lib/data'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const addItem = useCartStore(s => s.addItem)
  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    const cx = r.width / 2
    const cy = r.height / 2
    setTilt({ x: -((e.clientY - r.top - cy) / cy) * 9, y: ((e.clientX - r.left - cx) / cx) * 9 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }, [])

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product)
    setAdded(true)
    toast.success(`${product.name} 담았습니다`, { duration: 2000 })
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
    >
      <Link href={`/products/${product.id}`}>
        <motion.div
          ref={cardRef}
          className="tilt-card bg-[#181818] border border-white/5 cursor-pointer relative overflow-hidden"
          style={{
            transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            boxShadow: hovered
              ? `${-tilt.y * 2}px ${-tilt.x * 2}px 40px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.07)`
              : 'none',
            transition: hovered ? 'box-shadow .1s' : 'transform .4s ease, box-shadow .4s ease',
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={handleMouseLeave}
        >
          {/* Image area */}
          <div className="relative w-full aspect-[3/4] bg-gradient-to-br from-[#1e1e1e] to-[#252525] flex items-center justify-center overflow-hidden">
            <motion.div
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: .4 }}
            >
              <ProductSvg type={product.svgKey} size={130} />
            </motion.div>

            {/* Hover overlay */}
            <motion.div
              className="absolute inset-0 bg-black/55 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: .25 }}
            >
              <motion.button
                onClick={handleAddToCart}
                className="bg-[#f5f3f0] text-black text-[.7rem] tracking-[.14em] uppercase font-semibold px-5 py-2.5 hover:bg-white transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                {added ? '✓ 담았어요' : '빠른 구매'}
              </motion.button>
            </motion.div>

            {/* Badge */}
            {product.badge === 'new' && (
              <span className="absolute top-2 left-2 bg-[#f5f3f0] text-black text-[.55rem] tracking-[.15em] uppercase px-2 py-0.5 font-semibold">New</span>
            )}
            {product.badge === 'sale' && (
              <span className="absolute top-2 left-2 bg-[#3a3a3a] text-white text-[.55rem] tracking-[.15em] uppercase px-2 py-0.5 font-semibold">
                -{discountPct}%
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-4 flex justify-between items-end">
            <div>
              <p className="text-[.82rem] leading-snug mb-1">{product.name}</p>
              <p className="text-[.65rem] tracking-[.1em] uppercase text-white/40">{product.brand}</p>
            </div>
            <div className="text-right">
              <p className="font-bebas text-[1.25rem] tracking-[.06em]">{formatPrice(product.price)}</p>
              {product.originalPrice && (
                <p className="text-[.65rem] text-white/30 line-through">{formatPrice(product.originalPrice)}</p>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
