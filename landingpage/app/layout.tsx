import type { Metadata } from 'next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Geist, Geist_Mono, Inter, Figtree } from 'next/font/google'
import '@fontsource-variable/alan-sans'
import { SiteFooter } from '@/components/home/site-footer'
import { SiteHeader } from '@/components/home/site-header'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'
import { toApiUrl } from '@/api/client'
import { SeoApi } from '@/api/seo.api'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
})

const GOOGLE_SITE_VERIFICATION = '_SfCWqYK7_P75Q_0d5_Tc8mZQ8pUUHeUOqS0tdEYXHs'
const GA_MEASUREMENT_ID = 'G-1G7W16M29Z'

export async function generateMetadata(): Promise<Metadata> {
  try {
    // Sử dụng SeoApi tập trung
    type GlobalSeoResponse = {
      data?: {
        siteName?: string
        siteDescription?: string
        defaultSeo?: { metaDescription?: string }
        favicon?: { url?: string }
      }
    }
    const data = (await SeoApi.getGlobalSeo()) as GlobalSeoResponse

    const globalData = data.data

    if (!globalData)
      return {
        title: 'HolisticVN',
        verification: { google: GOOGLE_SITE_VERIFICATION },
      }

    const siteName = globalData.siteName || 'HolisticVN'
    const seo = globalData.defaultSeo || {}

    let faviconUrl = '/favicon.ico'
    if (globalData.favicon?.url) {
      faviconUrl = toApiUrl(globalData.favicon.url)
    }

    return {
      title: {
        // CẤU HÌNH TEMPLATE TỰ ĐỘNG Ở ĐÂY:
        // Mọi trang con (như trang Blog) nếu trả về title "Blog", Next.js sẽ tự ghép thành "Blog | HolisticVN"
        template: `%s | ${siteName}`,
        default: siteName, // Áp dụng cho trang chủ nếu trang chủ không truyền title
      },
      description: seo.metaDescription || globalData.siteDescription,
      icons: { icon: faviconUrl },
      verification: { google: GOOGLE_SITE_VERIFICATION },
      // Bạn có thể setup openGraph mặc định ở đây luôn
    }
  } catch {
    return {
      title: 'HolisticVN',
      verification: { google: GOOGLE_SITE_VERIFICATION },
    }
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <Toaster />
      </body>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
    </html>
  )
}
