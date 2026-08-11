import HomePage from '@/components/features/home-page/HomePage'
import { HomeScrollEffects } from '@/components/home/home-scroll-effects'

export default async function Home() {
  return (
    <main id="main-content">
      <HomeScrollEffects />
      <HomePage />
    </main>
  )
}
