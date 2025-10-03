import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BOMANI - Redefining Velocity',
  description: 'Experience the pinnacle of automotive artistry. BOMANI represents the future of luxury performance vehicles.',
  keywords: ['luxury cars', 'supercars', 'hypercars', 'performance', 'automotive', 'BOMANI'],
  authors: [{ name: 'BOMANI Automotive' }],
  creator: 'BOMANI Automotive',
  publisher: 'BOMANI Automotive',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://bomani.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'BOMANI - Redefining Velocity',
    description: 'Experience the pinnacle of automotive artistry. BOMANI represents the future of luxury performance vehicles.',
    url: 'https://bomani.com',
    siteName: 'BOMANI',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BOMANI Luxury Automotive',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BOMANI - Redefining Velocity',
    description: 'Experience the pinnacle of automotive artistry.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
