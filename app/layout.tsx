import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Fashion Savana - Virtual Try-On & AI Recommendations',
  description: 'Experience fashion like never before with AI-powered virtual try-on and smart outfit recommendations',
  keywords: 'fashion, virtual try-on, AI recommendations, clothing, accessories',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-gray-50">
        {children}
      </body>
    </html>
  )
}
