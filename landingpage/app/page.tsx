import HomePage from '@/components/features/home-page/HomePage'
import { OurTeam } from '@/components/home/our-team'
import { WhyUs } from '@/components/home/why-us'

export default function Home() {
  return (
    <main id="main-content">
      <HomePage />
      <WhyUs />
      <OurTeam />
    </main>
  )
}
