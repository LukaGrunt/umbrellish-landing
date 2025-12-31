import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Umbrellish — Intent, Not Interfaces',
  description: 'Umbrellish is an intent-based interaction layer that turns goals into on-chain actions.',
  openGraph: {
    title: 'Umbrellish — Intent, Not Interfaces',
    description: 'Umbrellish is an intent-based interaction layer that turns goals into on-chain actions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Umbrellish — Intent, Not Interfaces',
    description: 'Umbrellish is an intent-based interaction layer that turns goals into on-chain actions.',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0A0A0A',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
