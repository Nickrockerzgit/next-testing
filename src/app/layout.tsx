import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Test Next.js App',
  description: 'Testing DevOps Agent',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
