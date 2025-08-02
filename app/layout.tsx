import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Edinam Hospital - Excellence in Healthcare | JCI Accredited Medical Center',
  description: 'Edinam Hospital is a JCI-accredited healthcare facility providing comprehensive medical services, emergency care, pharmacy services, and virtual tours. Book appointments online with our expert medical team.',
  keywords: 'hospital, healthcare, medical center, JCI accredited, emergency care, appointment booking, pharmacy, virtual tour, telemedicine, cardiology, neurology, pediatrics',
  authors: [{ name: 'Edinam Hospital' }],
  creator: 'Edinam Hospital',
  publisher: 'Edinam Hospital',
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Edinam Hospital - Excellence in Healthcare',
    description: 'JCI-accredited healthcare facility providing comprehensive medical services and emergency care.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Edinam Hospital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Edinam Hospital - Excellence in Healthcare',
    description: 'JCI-accredited healthcare facility providing comprehensive medical services.',
  },
  alternates: {
    canonical: 'https://edinhospital.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#22c55e',
              color: '#fff',
              borderRadius: '8px',
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: {
              iconTheme: {
                primary: '#fff',
                secondary: '#22c55e',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
      </body>
    </html>
  )
} 