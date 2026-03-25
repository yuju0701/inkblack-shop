'use client'

import { useEffect, use } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { useCartStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Suspense } from 'react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const clearCart = useCartStore(s => s.clearCart)
  const orderId = searchParams.get('orderId') ?? ''
  const amount = Number(searchParams.get('amount') ?? 0)
  const paymentKey = searchParams.get('paymentKey') ?? ''

  useEffect(() => {
    // 결제 승인 API 호출 후 장바구니 비우기
    if (paymentKey && orderId && amount) {
      fetch('/api/payment/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentKey, orderId, amount }),
      }).then(() => clearCart())
    } else {
      clearCart()
    }
  }, [paymentKey, orderId, amount, clearCart])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="mb-8"
      >
        <CheckCircle size={72} className="text-white/70 mx-auto" strokeWidth={1} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .2 }}
        className="space-y-4"
      >
        <h1 className="font-bebas text-[clamp(2.5rem,6vw,5rem)] tracking-[.05em]">PAYMENT COMPLETE</h1>
        <p className="text-[.85rem] text-white/50 leading-7">결제가 성공적으로 완료되었습니다.<br />빠른 배송으로 찾아뵙겠습니다.</p>

        <div className="bg-[#181818] border border-white/8 px-8 py-5 inline-block text-left space-y-2 mt-4">
          <p className="text-[.68rem] tracking-[.15em] uppercase text-white/35 mb-3">주문 정보</p>
          <div className="flex gap-8 text-[.8rem]">
            <div>
              <p className="text-white/35 text-[.65rem] mb-1">주문번호</p>
              <p className="font-mono text-[.78rem]">{orderId}</p>
            </div>
            <div>
              <p className="text-white/35 text-[.65rem] mb-1">결제금액</p>
              <p className="font-bebas text-[1.1rem] tracking-[.05em]">{formatPrice(amount)}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 justify-center mt-6 flex-wrap">
          <Link href="/" className="bg-[#f5f3f0] text-black text-[.75rem] tracking-[.14em] uppercase font-semibold px-7 py-3 hover:bg-white transition-colors">
            홈으로
          </Link>
          <Link href="/products" className="border border-white/20 text-white text-[.75rem] tracking-[.14em] uppercase px-7 py-3 hover:bg-white/5 transition-colors">
            쇼핑 계속하기
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  )
}
