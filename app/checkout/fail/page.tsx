'use client'

import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { XCircle } from 'lucide-react'
import { Suspense } from 'react'

function FailContent() {
  const searchParams = useSearchParams()
  const message = searchParams.get('message') ?? '결제가 취소되었거나 오류가 발생했습니다.'

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="mb-8"
      >
        <XCircle size={72} className="text-white/30 mx-auto" strokeWidth={1} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .2 }}
        className="space-y-4"
      >
        <h1 className="font-bebas text-[clamp(2.5rem,6vw,5rem)] tracking-[.05em] text-white/60">PAYMENT FAILED</h1>
        <p className="text-[.85rem] text-white/40 leading-7 max-w-xs mx-auto">{message}</p>

        <div className="flex gap-3 justify-center mt-6 flex-wrap">
          <Link href="/checkout" className="bg-[#f5f3f0] text-black text-[.75rem] tracking-[.14em] uppercase font-semibold px-7 py-3 hover:bg-white transition-colors">
            다시 시도
          </Link>
          <Link href="/cart" className="border border-white/20 text-white text-[.75rem] tracking-[.14em] uppercase px-7 py-3 hover:bg-white/5 transition-colors">
            장바구니로
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function FailPage() {
  return (
    <Suspense>
      <FailContent />
    </Suspense>
  )
}
