import { OurTeam } from '@/components/home/our-team'
import { WhyUs } from '@/components/home/why-us'

export default function Home() {
  return (
    <main id="main-content" className="home-root">
      <WhyUs />
      <OurTeam />
    </main>
  )
}
