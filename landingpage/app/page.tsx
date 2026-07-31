import { SiteFooter } from '@/components/home/site-footer'
import { SiteHeader } from '@/components/home/site-header'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1" />
      <SiteFooter />
    </>
  )
}
