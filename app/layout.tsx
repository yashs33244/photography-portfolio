import type { Metadata } from 'next'
import type { Viewport } from 'next'
import './globals.css'
import Script from 'next/script'

export const metadata: Metadata = { title: 'Yash Singh — Photography' }

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Script src="https://unpkg.com/gsap@3.12.5/dist/gsap.min.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  )
}
