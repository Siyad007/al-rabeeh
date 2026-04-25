'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import Logo from '@/components/Logo/Logo'

const navLinks = [
  { href: '#hero',         label: 'Home' },
  { href: '#menu',         label: 'Menu' },
  { href: '#locations',    label: 'Locations' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact',      label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 3.2, ease: [0.16, 1, 0.3, 1] }}
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-dark-900/5 shadow-xl py-6'
            : 'bg-transparent py-14'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative flex items-center justify-between">
          
          {/* Mobile Menu Toggle (Left on Mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`
              lg:hidden p-2 transition-colors
              ${scrolled ? 'text-dark-900' : 'text-white'}
            `}
          >
            <Menu size={32} />
          </button>

          {/* Desktop Grid Layout */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center w-full gap-8">
            {/* Left Links */}
            <div className="flex gap-12 justify-start">
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`
                    text-[16px] font-black uppercase tracking-[0.45em] transition-all duration-300 hover:text-gold-500
                    ${scrolled ? 'text-dark-900' : 'text-white'}
                  `}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Logo (Centered) */}
            <div className="flex justify-center px-8">
              <Logo theme={scrolled ? 'dark' : 'light'} />
            </div>

            {/* Right Links & Actions */}
            <div className="flex items-center gap-12 justify-end">
              {navLinks.slice(2).map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`
                    text-[16px] font-black uppercase tracking-[0.45em] transition-all duration-300 hover:text-gold-500
                    ${scrolled ? 'text-dark-900' : 'text-white'}
                  `}
                >
                  {link.label}
                </a>
              ))}
              <motion.a
                href="tel:+966112345678"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  p-3.5 rounded-full transition-all
                  ${scrolled 
                    ? 'bg-dark-900 text-white' 
                    : 'bg-white/10 text-white backdrop-blur-md'
                  }
                `}
              >
                <Phone size={18} />
              </motion.a>
            </div>
          </div>

          {/* Mobile Logo (Hidden on Desktop) */}
          <div className="lg:hidden">
            <Logo theme={scrolled ? 'dark' : 'light'} />
          </div>

          {/* Call Button (Right on Mobile) */}
          <a
            href="tel:+966112345678"
            className={`
              lg:hidden p-2 transition-colors
              ${scrolled ? 'text-dark-900' : 'text-white'}
            `}
          >
            <Phone size={28} />
          </a>
        </div>
      </motion.nav>

      {/* Mobile Menu (Centered Content) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#FDFBF7] flex flex-col items-center justify-center p-8 lg:hidden"
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-10 right-10 text-dark-900 p-2">
              <X size={32} />
            </button>
            
            <div className="mb-16">
              <Logo theme="dark" size="large" />
            </div>

            <div className="flex flex-col items-center gap-10 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-dark-900 text-4xl font-luxury font-bold hover:text-gold-700 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="mt-20 pt-10 border-t border-dark-900/10 flex flex-col items-center gap-6">
              <a href="tel:+966112345678" className="flex flex-col items-center gap-4 text-dark-900/40 text-sm font-black tracking-widest uppercase">
                <div className="w-16 h-16 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Phone className="text-gold-700" size={24} />
                </div>
                +966 11 234 5678
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
