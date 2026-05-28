import type { Metadata, Viewport } from 'next'
import { Outfit, Work_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const workSans = Work_Sans({ 
  subsets: ['latin'],
  variable: '--font-work-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Casa Viana Cascais | Restaurante em Cascais ⭐4.6',
  description: 'Excelência e qualidade na gastronomia portuguesa em Cascais. Pratos tradicionais, marisco fresco, ambiente acolhedor. ⭐4.6 (152 avaliações). Contacte-nos via WhatsApp!',
  keywords: 'Restaurante Cascais, Casa Viana, gastronomia portuguesa, marisco Cascais, melhor restaurante Cascais',
  authors: [{ name: 'Casa Viana Cascais' }],
  openGraph: {
    title: 'Casa Viana Cascais | Restaurante em Cascais',
    description: 'Excelência e qualidade na gastronomia portuguesa em Cascais. ⭐4.6 (152 avaliações)',
    type: 'website',
    locale: 'pt_PT',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#4a7598',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-PT" className={`${outfit.variable} ${workSans.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Casa Viana Cascais",
              "image": "",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rua do Centro, 123",
                "addressLocality": "Cascais",
                "postalCode": "0000-000",
                "addressCountry": "PT"
              },
              "telephone": "+999999999",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.6",
                "reviewCount": "152"
              },
              "servesCuisine": "Portuguese",
              "priceRange": "€€"
            })
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
