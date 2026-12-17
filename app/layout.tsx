import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'OLIVE TEKSTİL | Premium Toptan Kumaş Tedarikçisi',
  description: 'Global moda markaları için yüksek kaliteli örme ve dokuma kumaşlar. İstanbul, Türkiye&apos;den ihracat kalitesinde toptan kumaş tedarikçisi.',
  keywords: ['toptan kumaş', 'tekstil tedarikçisi', 'örme kumaş', 'pamuklu kumaş', 'Türk tekstili', 'kumaş ihracatı'],
}

export const viewport: Viewport = {
  themeColor: '#2d2d2d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className="bg-background">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
