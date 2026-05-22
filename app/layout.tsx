import type { Metadata } from 'next'
import './globals.css'
import Script from 'next/script'

export const metadata: Metadata = { title: 'MAREN HOLT — Photography' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script src="https://unpkg.com/gsap@3.12.5/dist/gsap.min.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  )
}
