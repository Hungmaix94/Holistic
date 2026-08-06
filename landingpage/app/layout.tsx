import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import '@fontsource-variable/alan-sans'
import { SiteFooter } from '@/components/home/site-footer'
import { SiteHeader } from '@/components/home/site-header'
import './globals.css'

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

export async function generateMetadata(): Promise<Metadata> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.holisticvn.com.au';
    const baseUrl = apiUrl.endsWith('/') ? apiUrl.slice(0, -1) : apiUrl;
    
    // Fetch Global SEO (Tận dụng cơ chế dedupe/cache của Next.js, không sợ bị gọi đúp API)
    const res = await fetch(`${baseUrl}/api/global?populate=favicon,defaultSeo.shareImage`, {
      headers: { 'Authorization': `Bearer ${process.env.NEXT_PUBLIC_API_KEY}` },
      next: { revalidate: 3600 } 
    });

    const data = await res.json();
    const globalData = data.data;

    if (!globalData) return { title: 'HolisticVN' };

    const siteName = globalData.siteName || 'HolisticVN';
    const seo = globalData.defaultSeo || {};
    
    let faviconUrl = '/favicon.ico';
    if (globalData.favicon?.url) {
      faviconUrl = globalData.favicon.url.startsWith('http') ? globalData.favicon.url : `${baseUrl}${globalData.favicon.url}`;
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
      // Bạn có thể setup openGraph mặc định ở đây luôn
    };
  } catch (error) {
    return { title: 'HolisticVN' };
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
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
