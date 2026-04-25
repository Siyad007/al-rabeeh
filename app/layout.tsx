import type { Metadata } from 'next'
import { Inter, Playfair_Display, Cormorant_Garamond, Noto_Kufi_Arabic } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import SmoothScroll from '@/components/SmoothScroll'
import Preloader from '@/components/Preloader/Preloader'
import { Toaster } from 'react-hot-toast'

/* ── Fonts ───────────────────────────────────────────────── */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
})

const notoKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  variable: '--font-noto-kufi',
  display: 'swap',
  weight: ['400', '600', '700'],
})

/* ── Metadata ────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'AL-RABEEH MANDHI — Authentic Arabian Cuisine | الربيح مندي',
  description:
    'Experience the finest Mandhi, Al-Fahm, and traditional Arabian dishes. Slow-cooked with authentic spices. Premium locations in Riyadh, Jeddah, and Dammam.',
  keywords: [
    'mandhi', 'al-rabeeh mandhi', 'Arabian restaurant', 'Saudi food',
    'al-fahm', 'chicken mandhi', 'lamb mandhi', 'Riyadh restaurant',
    'مندي', 'الربيح مندي', 'مطعم سعودي',
  ],
  openGraph: {
    title: 'AL-RABEEH MANDHI — Authentic Arabian Cuisine',
    description: 'Experience the finest Mandhi & Al-Fahm — slow-cooked with authentic spices.',
    type: 'website',
  },
}

/* ── Layout ──────────────────────────────────────────────── */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${notoKufi.variable} scroll-smooth`}
    >
      <body className="bg-[#FDFBF7] text-[#1A1A1A] antialiased font-sans">
        <Preloader />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: 'hot-toast-custom',
            duration: 4000,
            style: {
              background: '#1A1A1A',
              color: '#fff',
              border: '1px solid rgba(212,165,116,0.3)',
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
            },
          }}
        />
      </body>
    </html>
  )
}
