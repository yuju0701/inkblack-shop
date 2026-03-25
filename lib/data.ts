export type Product = {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  category: 'machines' | 'inks' | 'needles' | 'aftercare' | 'power' | 'stencil'
  description: string
  details: string[]
  badge?: 'new' | 'sale'
  stock: number
  svgKey: string // hero SVG 식별자
}

export const CATEGORIES = [
  { id: 'all',       label: 'ALL' },
  { id: 'machines',  label: 'Machines' },
  { id: 'inks',      label: 'Inks' },
  { id: 'needles',   label: 'Needles' },
  { id: 'aftercare', label: 'Aftercare' },
  { id: 'power',     label: 'Power' },
  { id: 'stencil',   label: 'Stencil' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Rotary Pro X1 머신',
    brand: 'Bishop Rotary',
    price: 320000,
    category: 'machines',
    badge: 'new',
    stock: 8,
    svgKey: 'machine',
    description: '전 세계 프로 타투이스트가 신뢰하는 로터리 머신. 정밀한 스트로크 조절과 저소음 모터.',
    details: ['스트로크: 3.5mm', '무게: 128g', '전압: 5-12V', '코드 포함'],
  },
  {
    id: 'p2',
    name: 'Hawk Pen V2',
    brand: 'Cheyenne',
    price: 580000,
    category: 'machines',
    badge: 'new',
    stock: 5,
    svgKey: 'machine',
    description: '펜형 로터리의 정수. 균형 잡힌 무게 배분으로 장시간 작업에도 손목 피로 최소화.',
    details: ['스트로크: 2.5 / 3.5 / 4.5mm 교체', '무게: 115g', '카트리지 호환', '독일산'],
  },
  {
    id: 'p3',
    name: 'Intenze Black Set',
    brand: 'Intenze',
    price: 85000,
    category: 'inks',
    stock: 20,
    svgKey: 'ink',
    description: '선명하고 깊은 블랙 발색. 미국 FDA 기준 통과, 비건 성분.',
    details: ['용량: 30ml x 3병', '블랙 3종 세트', '비건·크루얼티 프리', 'EU REACH 적합'],
  },
  {
    id: 'p4',
    name: 'Dynamic Black Ink',
    brand: 'Dynamic',
    price: 28000,
    originalPrice: 35000,
    category: 'inks',
    badge: 'sale',
    stock: 35,
    svgKey: 'ink',
    description: '부드러운 흐름과 뛰어난 발색력. 블랙 워크 전문.',
    details: ['용량: 30ml', '미국산', '빠른 치유', '방수 성분'],
  },
  {
    id: 'p5',
    name: 'Curved Magnum 50팩',
    brand: 'Cheyenne',
    price: 42000,
    originalPrice: 52000,
    category: 'needles',
    badge: 'sale',
    stock: 50,
    svgKey: 'needle',
    description: '커브드 마그넘으로 부드러운 쉐이딩과 블렌딩에 최적화.',
    details: ['사이즈: #12 (0.35mm)', '곡률: 15°', '멸균 개별 포장', '50개입'],
  },
  {
    id: 'p6',
    name: 'Round Liner 카트리지',
    brand: 'Kwadron',
    price: 38000,
    category: 'needles',
    badge: 'new',
    stock: 40,
    svgKey: 'needle',
    description: '정밀한 라이닝 작업을 위한 프리미엄 카트리지 니들.',
    details: ['RL 3 / 5 / 7 / 9', '솔더리스', '폴란드산', '20개입'],
  },
  {
    id: 'p7',
    name: 'Saniderm 애프터케어',
    brand: 'Saniderm',
    price: 18000,
    category: 'aftercare',
    stock: 60,
    svgKey: 'aftercare',
    description: '타투 치유를 돕는 의료용 투명 필름. 방수·통기성.',
    details: ['사이즈: 10cm x 2m', '방수', 'FDA 승인', '3~5일 지속'],
  },
  {
    id: 'p8',
    name: 'Digital Power Supply',
    brand: 'Dragonhawk',
    price: 128000,
    category: 'power',
    badge: 'new',
    stock: 12,
    svgKey: 'power',
    description: 'LCD 디스플레이 전압·전류 정밀 조절. 안정적인 출력.',
    details: ['출력: 0-18V', 'LCD 디스플레이', '과전류 보호', '클립코드 포함'],
  },
  {
    id: 'p9',
    name: 'Spirit 스텐실지 100매',
    brand: 'Spirit',
    price: 35000,
    originalPrice: 42000,
    category: 'stencil',
    badge: 'sale',
    stock: 25,
    svgKey: 'stencil',
    description: '또렷한 전사와 오래 유지되는 스텐실. 세계 1위 브랜드.',
    details: ['A4 사이즈', '4겹 구조', '100매', '써멀 프린터 호환'],
  },
]

export function getProduct(id: string) {
  return PRODUCTS.find(p => p.id === id)
}

export function getProductsByCategory(cat: string) {
  if (cat === 'all') return PRODUCTS
  return PRODUCTS.filter(p => p.category === cat)
}
