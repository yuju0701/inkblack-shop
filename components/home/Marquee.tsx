const ITEMS = [
  'TATTOO MACHINES', 'PROFESSIONAL INKS', 'PREMIUM NEEDLES',
  'AFTERCARE', 'POWER SUPPLY', 'STENCIL PAPER',
]

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS]
  return (
    <div className="border-t border-b border-white/6 py-3 bg-[#161616] overflow-hidden">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-6 shrink-0">
            <span className="font-bebas text-[.9rem] tracking-[.2em] text-white/40">{item}</span>
            <span className="text-white/15 text-[.6rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
