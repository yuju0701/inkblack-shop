'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCartStore } from '@/lib/store'
import { formatPrice, generateOrderId } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

declare global {
  interface Window { TossPayments: (clientKey: string) => TossPaymentsInstance }
}
type TossPaymentsInstance = {
  requestPayment: (method: string, options: Record<string, unknown>) => Promise<void>
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCartStore()
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const shippingFee = total() >= 50000 ? 0 : 3000
  const totalAmount = total() + shippingFee
  const orderId = generateOrderId()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handlePay = async () => {
    if (!form.name || !form.email || !form.phone || !form.address) {
      setError('모든 항목을 입력해주세요.')
      return
    }
    setError('')
    setLoading(true)

    try {
      // 토스페이먼츠 SDK 동적 로드
      await loadTossScript()
      const toss = window.TossPayments(process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!)
      const origin = window.location.origin
      await toss.requestPayment('카드', {
        amount: totalAmount,
        orderId,
        orderName: items.length === 1 ? items[0].product.name : `${items[0].product.name} 외 ${items.length - 1}건`,
        customerName: form.name,
        customerEmail: form.email,
        successUrl: `${origin}/checkout/success?orderId=${orderId}&amount=${totalAmount}`,
        failUrl: `${origin}/checkout/fail`,
      })
    } catch (e: unknown) {
      const err = e as { code?: string; message?: string }
      if (err.code === 'USER_CANCEL') {
        setError('결제를 취소했습니다.')
      } else {
        setError(err.message ?? '결제 오류가 발생했습니다.')
      }
      setLoading(false)
    }
  }

  if (items.length === 0) {
    router.replace('/cart')
    return null
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-8 lg:px-16 max-w-[1000px] mx-auto">
      <Link href="/cart" className="inline-flex items-center gap-2 text-[.72rem] tracking-[.1em] uppercase text-white/40 hover:text-white mb-10 transition-colors">
        <ArrowLeft size={14} /> 장바구니로
      </Link>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-[.68rem] tracking-[.28em] uppercase text-white/40 mb-2">결제</p>
        <h1 className="font-bebas text-[clamp(2.2rem,5vw,4rem)] tracking-[.05em] mb-10">CHECKOUT</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="space-y-4">
          <h2 className="font-bebas text-xl tracking-widest text-white/60 mb-2">배송 정보</h2>
          {[
            { name: 'name', label: '이름', placeholder: '홍길동', type: 'text' },
            { name: 'email', label: '이메일', placeholder: 'ink@example.com', type: 'email' },
            { name: 'phone', label: '연락처', placeholder: '010-0000-0000', type: 'tel' },
          ].map(f => (
            <div key={f.name}>
              <label className="block text-[.68rem] tracking-[.15em] uppercase text-white/40 mb-1.5">{f.label}</label>
              <input
                name={f.name}
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.name as keyof typeof form]}
                onChange={handleChange}
                className="w-full bg-[#181818] border border-white/10 text-white text-[.85rem] px-4 py-3 outline-none focus:border-white/40 placeholder:text-white/20 transition-colors"
              />
            </div>
          ))}
          <div>
            <label className="block text-[.68rem] tracking-[.15em] uppercase text-white/40 mb-1.5">배송지 주소</label>
            <textarea
              name="address"
              placeholder="서울특별시 강남구 ..."
              value={form.address}
              onChange={handleChange}
              rows={3}
              className="w-full bg-[#181818] border border-white/10 text-white text-[.85rem] px-4 py-3 outline-none focus:border-white/40 placeholder:text-white/20 transition-colors resize-none"
            />
          </div>

          {error && <p className="text-red-400/80 text-[.75rem]">{error}</p>}

          {/* 테스트 안내 */}
          <div className="bg-[#1c1c1c] border border-white/8 p-4 rounded text-[.72rem] text-white/40 leading-6">
            <p className="text-white/60 font-semibold mb-1">🧪 모의결제 안내</p>
            <p>토스페이먼츠 테스트 환경입니다. 실제 결제가 이루어지지 않습니다.</p>
            <p>카드번호: <span className="text-white/60">4242 4242 4242 4242</span> / 유효기간: <span className="text-white/60">임의</span> / CVC: <span className="text-white/60">임의</span></p>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}
          className="bg-[#181818] border border-white/5 p-6 h-fit sticky top-24"
        >
          <h2 className="font-bebas text-xl tracking-widest mb-5">주문 내역</h2>
          <div className="space-y-3 mb-5">
            {items.map(i => (
              <div key={i.product.id} className="flex justify-between text-[.78rem]">
                <span className="text-white/50 truncate mr-3">{i.product.name} × {i.quantity}</span>
                <span className="shrink-0">{formatPrice(i.product.price * i.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/8 pt-4 space-y-2 text-[.8rem] mb-6">
            <div className="flex justify-between text-white/40">
              <span>배송비</span>
              <span>{shippingFee === 0 ? '무료' : formatPrice(shippingFee)}</span>
            </div>
            <div className="flex justify-between font-semibold text-[.9rem]">
              <span>총 결제금액</span>
              <span className="font-bebas text-[1.3rem] tracking-[.05em]">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          <button
            onClick={handlePay}
            disabled={loading}
            className="w-full bg-[#f5f3f0] text-black text-[.78rem] tracking-[.14em] uppercase font-semibold py-3.5 hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '결제창 열는 중...' : `${formatPrice(totalAmount)} 결제하기`}
          </button>
        </motion.div>
      </div>
    </div>
  )
}

function loadTossScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.getElementById('toss-payments-sdk')) { resolve(); return }
    const script = document.createElement('script')
    script.id = 'toss-payments-sdk'
    script.src = 'https://js.tosspayments.com/v1/payment'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('토스페이먼츠 SDK 로드 실패'))
    document.head.appendChild(script)
  })
}
