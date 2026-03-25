'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { ProductSvg } from '@/components/svg/TattooSvgs'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeItem, updateQty, total, count } = useCartStore()

  if (count() === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
      <ShoppingBag size={48} className="text-white/15" />
      <p className="font-bebas text-3xl tracking-widest text-white/30">장바구니가 비었습니다</p>
      <Link href="/products" className="text-[.75rem] tracking-[.14em] uppercase bg-[#f5f3f0] text-black px-7 py-3 font-semibold hover:bg-white transition-colors">
        쇼핑 계속하기
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 lg:px-16 max-w-[1100px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-[.68rem] tracking-[.28em] uppercase text-white/40 mb-2">장바구니</p>
        <h1 className="font-bebas text-[clamp(2.2rem,5vw,4rem)] tracking-[.05em] mb-10">MY CART</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* Items */}
        <div className="space-y-px">
          <AnimatePresence>
            {items.map((item, i) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -30, height: 0 }}
                transition={{ delay: i * .05 }}
                className="flex gap-4 bg-[#181818] border border-white/5 p-4 sm:p-5"
              >
                {/* Thumb */}
                <div className="w-20 h-24 sm:w-24 sm:h-28 bg-[#222] shrink-0 flex items-center justify-center">
                  <ProductSvg type={item.product.svgKey} size={60} />
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
                  <div>
                    <p className="text-[.65rem] tracking-[.1em] uppercase text-white/35">{item.product.brand}</p>
                    <p className="text-[.85rem] leading-snug truncate">{item.product.name}</p>
                  </div>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    {/* Qty control */}
                    <div className="flex items-center border border-white/12">
                      <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-[.82rem]">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-bebas text-[1.15rem] tracking-[.05em]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button onClick={() => removeItem(item.product.id)} className="text-white/25 hover:text-white/60 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}
          className="bg-[#181818] border border-white/5 p-6 h-fit sticky top-24"
        >
          <h2 className="font-bebas text-xl tracking-widest mb-6">ORDER SUMMARY</h2>

          <div className="space-y-3 mb-6 text-[.82rem]">
            <div className="flex justify-between text-white/50">
              <span>상품 합계</span>
              <span>{formatPrice(total())}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>배송비</span>
              <span>{total() >= 50000 ? <span className="text-white/30">무료</span> : '3,000원'}</span>
            </div>
            <div className="border-t border-white/8 pt-3 flex justify-between font-semibold text-[.9rem]">
              <span>총 결제금액</span>
              <span className="font-bebas text-[1.3rem] tracking-[.05em]">
                {formatPrice(total() + (total() >= 50000 ? 0 : 3000))}
              </span>
            </div>
          </div>

          {total() < 50000 && (
            <p className="text-[.65rem] text-white/30 text-center mb-4">
              {formatPrice(50000 - total())} 더 구매 시 무료배송
            </p>
          )}

          <Link
            href="/checkout"
            className="block w-full text-center bg-[#f5f3f0] text-black text-[.78rem] tracking-[.14em] uppercase font-semibold py-3.5 hover:bg-white transition-colors"
          >
            결제하기 →
          </Link>
          <Link href="/products" className="block w-full text-center mt-3 text-[.7rem] tracking-[.1em] uppercase text-white/30 hover:text-white transition-colors py-2">
            쇼핑 계속하기
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
