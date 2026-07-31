import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HolisticVN',
  description: 'Holistic care and services',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
