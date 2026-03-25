'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { PRODUCTS, CATEGORIES } from '@/lib/data'
import ProductCard from '@/components/product/ProductCard'
import { Suspense } from 'react'

function ProductsContent() {
  const searchParams = useSearchParams()
  const initialCat = searchParams.get('cat') ?? 'all'
  const [activeCat, setActiveCat] = useState(initialCat)
  const [sort, setSort] = useState<'default' | 'asc' | 'desc'>('default')

  const filtered = useMemo(() => {
    const base = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat)
    if (sort === 'asc') return [...base].sort((a, b) => a.price - b.price)
    if (sort === 'desc') return [...base].sort((a, b) => b.price - a.price)
    return base
  }, [activeCat, sort])

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <p className="text-[.68rem] tracking-[.28em] uppercase text-white/40 mb-2">쇼핑하기</p>
        <h1 className="font-bebas text-[clamp(2.5rem,6vw,5rem)] tracking-[.05em]">ALL PRODUCTS</h1>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 border-b border-white/8 pb-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`text-[.7rem] tracking-[.12em] uppercase px-4 py-2 border transition-all duration-200 ${
                activeCat === cat.id
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent text-white/50 border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value as typeof sort)}
          className="bg-transparent border border-white/15 text-white/60 text-[.7rem] tracking-[.1em] uppercase px-3 py-2 outline-none hover:border-white/40 transition-colors w-fit"
        >
          <option value="default" className="bg-[#1c1c1c]">기본 정렬</option>
          <option value="asc" className="bg-[#1c1c1c]">가격 낮은 순</option>
          <option value="desc" className="bg-[#1c1c1c]">가격 높은 순</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-5">
        {filtered.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24 text-white/30 text-[.85rem] tracking-widest uppercase">
          해당 카테고리에 상품이 없습니다.
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  )
}
