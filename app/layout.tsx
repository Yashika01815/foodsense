import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FoodSense AI | Personalized Recipes & Wellness',
  description: 'Discover personalized recipes and Ayurvedic wellness guidance through AI-powered conversations with voice support in English and Hindi.',
  generator: 'v0.app',
  keywords: ['AI recipes', 'personalized cooking', 'Ayurvedic wellness', 'voice cooking guide', 'food recommendations'],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
}

export const viewport: Viewport = {
  themeColor: '#FF7A3B',
  colorScheme: 'light',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --font-sans: ${geist.style.fontFamily};
            --font-mono: ${geistMono.style.fontFamily};
          }
        `}</style>
      </head>
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
