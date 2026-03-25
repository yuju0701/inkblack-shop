import Link from 'next/link'
import { PRODUCTS } from '@/lib/data'
import ProductCard from '@/components/product/ProductCard'
export default function HomeProducts() {
  const featured = PRODUCTS.slice(0, 6)
  return (
    <section id="products" className="py-24 px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-[.68rem] tracking-[.28em] uppercase text-white/40 mb-2">신상품</p>
          <h2 className="font-bebas text-[clamp(2.4rem,5vw,4.5rem)] tracking-[.06em]">NEW ARRIVALS</h2>
        </div>
        <Link href="/products" className="text-[.72rem] tracking-[.1em] uppercase text-white/40 hover:text-white border-b border-white/20 hover:border-white pb-px transition-all">
          전체 보기 →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}
