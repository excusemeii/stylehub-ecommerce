import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { NotificationProvider } from '@/context/NotificationContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StyleHub - Fashion Store',
  description: 'Discover the latest trends in men\'s and women\'s fashion. Shop premium clothing with StyleHub.',
  keywords: 'fashion, clothing, men, women, style, trendy, ecommerce',
  authors: [{ name: 'StyleHub Team' }],
  openGraph: {
    title: 'StyleHub - Fashion Store',
    description: 'Discover the latest trends in men\'s and women\'s fashion',
    type: 'website',
    locale: 'en_US',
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
        <NotificationProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </NotificationProvider>
      </body>
    </html>
  )
}
