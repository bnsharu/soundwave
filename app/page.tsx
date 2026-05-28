import { MainLayout } from '@/components/main-layout'
import { HeroBanner } from '@/components/hero-banner'
import { MoodCategories } from '@/components/mood-categories'
import { HomeContent } from '@/components/home-content'

export default function HomePage() {
  return (
    <MainLayout>
      <div className="space-y-12">
        <HeroBanner />
        <MoodCategories />
        <HomeContent />
      </div>
    </MainLayout>
  )
}
