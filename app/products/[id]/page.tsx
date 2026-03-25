'use client'

import { use, useState } from 'react'
import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { useCartStore } from '@/lib/store'
import { getProduct } from '@/lib/data'
import { formatPrice } from '@/lib/utils'
import { ProductSvg } from '@/components/svg/TattooSvgs'
import { toast } from 'sonner'
import Link from 'next/link'
import { Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react'

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = getProduct(id)
  if (!product) notFound()

  const addItem = useCartStore(s => s.addItem)
  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    toast.success(`${product.name} ${qty}개 담았습니다`)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
      <Link href="/products" className="inline-flex items-center gap-2 text-[.72rem] tracking-[.1em] uppercase text-white/40 hover:text-white mb-10 transition-colors">
        <ArrowLeft size={14} /> 목록으로
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: product image */}
        <motion.div
          initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .5 }}
          className="relative aspect-square bg-gradient-to-br from-[#1e1e1e] to-[#141414] border border-white/6 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'drop-shadow(0 0 30px rgba(201,192,176,.15))' }}
          >
            <ProductSvg type={product.svgKey} size={220} />
          </motion.div>

          {product.badge === 'new' && (
            <span className="absolute top-4 left-4 bg-[#f5f3f0] text-black text-[.6rem] tracking-[.15em] uppercase px-3 py-1 font-semibold">New</span>
          )}
          {product.badge === 'sale' && (
            <span className="absolute top-4 left-4 bg-[#3a3a3a] text-white text-[.6rem] tracking-[.15em] uppercase px-3 py-1 font-semibold">
              -{discountPct}%
            </span>
          )}
        </motion.div>

        {/* Right: info */}
        <motion.div
          initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .5, delay: .1 }}
          className="flex flex-col justify-center gap-6"
        >
          <div>
            <p className="text-[.68rem] tracking-[.2em] uppercase text-white/40 mb-2">{product.brand}</p>
            <h1 className="font-bebas text-[clamp(2rem,4vw,3.5rem)] tracking-[.04em] leading-tight">{product.name}</h1>
          </div>

          <div className="flex items-end gap-3">
            <span className="font-bebas text-[2.2rem] tracking-[.06em]">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-white/30 line-through text-[.9rem] mb-1">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="text-[.85rem] text-white/55 leading-7 border-t border-b border-white/7 py-5">
            {product.description}
          </p>

          <ul className="space-y-2">
            {product.details.map(d => (
              <li key={d} className="flex items-center gap-3 text-[.78rem] text-white/50">
                <span className="w-1 h-1 rounded-full bg-white/30 shrink-0" />
                {d}
              </li>
            ))}
          </ul>

          <p className="text-[.7rem] tracking-[.1em] uppercase text-white/30">
            재고: {product.stock}개
          </p>

          {/* Qty + Add to cart */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center border border-white/15">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors">
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-[.85rem]">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors">
                <Plus size={14} />
              </button>
            </div>

            <motion.button
              onClick={handleAdd}
              whileTap={{ scale: 0.97 }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-[.78rem] tracking-[.14em] uppercase font-semibold transition-all duration-300 ${
                added
                  ? 'bg-[#2a2a2a] text-[#c9c0b0] border border-white/15'
                  : 'bg-[#f5f3f0] text-black hover:bg-white'
              }`}
            >
              <ShoppingCart size={15} />
              {added ? '✓ 담았어요' : '장바구니 담기'}
            </motion.button>
          </div>

          <Link
            href="/cart"
            className="text-center text-[.72rem] tracking-[.12em] uppercase text-white/35 hover:text-white border-b border-white/10 hover:border-white pb-px w-fit mx-auto transition-all"
          >
            장바구니 바로 가기 →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
