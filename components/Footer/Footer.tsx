'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import Logo from '@/components/Logo/Logo'

const NAV_LINKS = [
  { label: 'Home',      href: '#hero' },
  { label: 'Menu',      href: '#menu' },
  { label: 'Locations', href: '#locations' },
  { label: 'Reviews',   href: '#testimonials' },
  { label: 'Contact',   href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <footer id="contact" className="bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden mt-40 lg:mt-80">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#D4A574 1.5px, transparent 1.5px)', backgroundSize: '60px 60px' }} 
      />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-48 relative z-10"
      >

        {/* Main Grid - Centered All Devices */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-24 mb-32 text-center">

          {/* About */}
          <motion.div variants={itemVariants} className="space-y-8 flex flex-col items-center">
            <Logo size="large" theme="light" />
            <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-xs font-medium">
              &ldquo;The Royal Standard of Arabian cuisine. Experience authentic Mandhi since 2008.&rdquo;
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <h3 className="text-white font-black text-[13px] lg:text-[14px] tracking-[0.4em] uppercase mb-10 border-gold-500 border-b-2 pb-4">Explore</h3>
            <ul className="space-y-6">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/40 hover:text-gold-500 transition-all text-sm lg:text-base font-bold tracking-wider flex items-center justify-center gap-3">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <h3 className="text-white font-black text-[10px] lg:text-xs tracking-[0.4em] uppercase mb-10 border-gold-500 border-b-2 pb-4">Connect</h3>
            <ul className="space-y-10">
              <li className="flex flex-col items-center gap-4 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Phone className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <div className="text-white/40 text-[12px] lg:text-[13px] uppercase font-black tracking-[0.2em] mb-2">Call Us</div>
                  <span className="text-xl lg:text-2xl font-bold text-white/90 tracking-tight">+966 11 234 5678</span>
                </div>
              </li>
              <li className="flex flex-col items-center gap-4 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Mail className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <div className="text-white/40 text-[12px] lg:text-[13px] uppercase font-black tracking-[0.2em] mb-2">Email</div>
                  <span className="text-xl lg:text-2xl font-bold text-white/90 tracking-tight">info@alrabeeh.com</span>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <h3 className="text-white font-black text-[10px] lg:text-xs tracking-[0.4em] uppercase mb-10 border-gold-500 border-b-2 pb-4">Dining Hours</h3>
            <ul className="space-y-10">
              <li className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <div className="font-black text-white/90 text-lg lg:text-xl mb-1">Mon – Thu</div>
                  <div className="text-white/40 text-xs lg:text-sm font-medium tracking-wide">11:00 AM – 12:00 AM</div>
                </div>
              </li>
              <li className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <div className="font-black text-white/90 text-lg lg:text-xl mb-1">Fri – Sat</div>
                  <div className="text-white/50 text-sm lg:text-base font-medium tracking-wide">11:00 AM – 1:00 AM</div>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* WhatsApp CTA */}
        <motion.div variants={itemVariants} className="flex flex-col items-center justify-center py-24 mb-24 border-y border-white/[0.05]">
          <p className="text-gold-500/60 text-[13px] lg:text-[14px] font-black uppercase tracking-[0.6em] mb-12">Ready to order?</p>
          <motion.a
            href="https://wa.me/966112345678?text=Hello!%20I%20would%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 lg:px-20 py-6 lg:py-8 bg-gradient-to-r from-gold-500 to-gold-700 text-dark-900 font-black text-xl lg:text-2xl tracking-[0.2em] uppercase rounded-full shadow-2xl text-center"
          >
            Order on WhatsApp
          </motion.a>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-center gap-10 text-white/30 text-[12px] lg:text-[13px] font-black tracking-[0.3em] uppercase text-center">
          <p>&copy; {currentYear} AL-RABEEH MANDHI. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Use</a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
