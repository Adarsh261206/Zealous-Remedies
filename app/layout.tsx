import type { Metadata } from 'next'
import { Playfair_Display, Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import '../styles/animations.css'
import LayoutWrapper from '@/components/layout/LayoutWrapper'
import AnimationProvider from '@/components/providers/AnimationProvider'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import PageLoader from '@/components/ui/PageLoader'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-accent',
  display: 'swap',
})

export const metadata: Metadata = {
  title:
    'Zealous Remedies | Premium Nutraceutical & Ayurvedic Contract Manufacturer — Mumbai',
  description:
    'WHO-GMP, ISO 9001:2015 & FSSAI certified manufacturer of tablets, capsules, sachets, protein powders & effervescents. Serving ortho, gynec, derma & beautician segments. Mumbai, India.',
  keywords: [
    'nutraceutical contract manufacturer',
    'ayurvedic manufacturer Mumbai',
    'WHO-GMP certified',
    'private label supplements India',
    'third party manufacturing',
  ],
  authors: [{ name: 'Zealous Remedies' }],
  metadataBase: new URL('https://zealousremedies.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title:
      'Zealous Remedies | Premium Nutraceutical & Ayurvedic Contract Manufacturer — Mumbai',
    description:
      'WHO-GMP, ISO 9001:2015 & FSSAI certified manufacturer serving ortho, gynec, derma & beautician segments.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://zealousremedies.com',
    siteName: 'Zealous Remedies',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Zealous Remedies - WHO-GMP Certified Manufacturer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zealous Remedies | WHO-GMP Certified Manufacturer',
    description:
      'Premium nutraceutical & ayurvedic contract manufacturing in Mumbai',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfairDisplay.variable} ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        {/* JSON-LD Schema for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Zealous Remedies',
              description:
                'WHO-GMP certified nutraceutical and ayurvedic contract manufacturer based in Mumbai, India',
              url: 'https://zealousremedies.com',
              telephone: ['+918433620131', '+918928062224'],
              email: 'zealousremedies2003@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Zealous House, Opp. Shreeram Hotel, Poisar',
                addressLocality: 'Kandivali East',
                addressRegion: 'Mumbai',
                postalCode: '400101',
                addressCountry: 'IN',
              },
              foundingDate: '2003',
              hasCredential: ['WHO-GMP', 'ISO 9001:2015', 'GMP', 'FSSAI'],
            }),
          }}
        />
        <PageLoader />
        <AnimationProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
          <WhatsAppButton />
        </AnimationProvider>
      </body>
    </html>
  )
}
