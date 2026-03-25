import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24 px-4 sm:px-8 lg:px-16 pt-14 pb-8">
      <div className="max-w-[1300px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-bebas text-2xl tracking-[.15em] text-white block mb-4">
              INK<span className="text-white/40">BLACK</span>
            </Link>
            <p className="text-[.78rem] text-white/40 leading-7 max-w-[220px]">
              전문 타투이스트를 위한 프리미엄 타투 용품. 국내 최다 브랜드 취급.
            </p>
          </div>
          <div>
            <h4 className="text-[.65rem] tracking-[.2em] uppercase text-white/60 mb-4">Shop</h4>
            {['머신', '잉크', '니들', '애프터케어', '전원장치'].map(s => (
              <Link key={s} href="/products" className="block text-[.78rem] text-white/35 hover:text-white mb-2 transition-colors">{s}</Link>
            ))}
          </div>
          <div>
            <h4 className="text-[.65rem] tracking-[.2em] uppercase text-white/60 mb-4">Support</h4>
            {['FAQ', '교환/반품', '배송조회', '공지사항'].map(s => (
              <span key={s} className="block text-[.78rem] text-white/35 mb-2">{s}</span>
            ))}
          </div>
          <div>
            <h4 className="text-[.65rem] tracking-[.2em] uppercase text-white/60 mb-4">Company</h4>
            {['About', 'Instagram', 'Contact', '개인정보처리방침'].map(s => (
              <span key={s} className="block text-[.78rem] text-white/35 mb-2">{s}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 border-t border-white/5 gap-2">
          <p className="text-[.7rem] text-white/25">© 2026 INKBLACK. All rights reserved.</p>
          <p className="text-[.7rem] text-white/25">사업자등록번호 000-00-00000</p>
        </div>
      </div>
    </footer>
  )
}
