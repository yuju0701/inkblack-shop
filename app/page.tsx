import Hero from '@/components/home/Hero'
import Marquee from '@/components/home/Marquee'
import FlashWall from '@/components/home/FlashWall'
import CategorySection from '@/components/home/CategorySection'
import HomeProducts from '@/components/home/HomeProducts'
import Stats from '@/components/home/Stats'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FlashWall />
      <CategorySection />
      <HomeProducts />
      <Stats />
    </>
  )
}
