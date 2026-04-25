'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Award, ChevronDown } from 'lucide-react'

export default function VideoHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] lg:min-h-[900px] w-full overflow-hidden bg-black"
      id="hero"
    >
      {/* ── Full Cinematic Background ───────────────────── */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.png"
          alt="Luxury Mandhi Feast"
          className="w-full h-full object-cover opacity-70 scale-110 lg:scale-105 transition-transform duration-[10s]"
        />
        {/* Deep, professional overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-black/40 lg:bg-black/30" />
      </div>

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center items-center text-center pt-64 lg:pt-80">
        
        <motion.div style={{ y: y1, opacity }} className="w-full">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.4 }}
            className="mb-10 lg:mb-16"
          >
            <div className="inline-flex items-center gap-3 lg:gap-4 px-6 lg:px-10 py-3.5 border border-gold-500/40 rounded-full backdrop-blur-xl bg-gold-500/15 shadow-2xl">
              <Award className="text-gold-500" size={16} />
              <span className="text-gold-500 text-[13px] lg:text-[14px] font-black tracking-[0.4em] uppercase">
                The Royal Standard
              </span>
            </div>
          </motion.div>

          {/* Titles */}
          <div className="relative mb-12 lg:mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 3.6 }}
              className="font-luxury font-black text-white leading-[0.85] tracking-tighter"
              style={{ fontSize: 'clamp(3.5rem, 15vw, 11rem)' }}
            >
              AL-RABEEH
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, delay: 4.1 }}
              className="h-[2px] lg:h-[4px] bg-gradient-to-r from-transparent via-gold-500 to-transparent w-3/4 lg:w-full mx-auto my-6 lg:my-8"
            />
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 3.8 }}
              className="font-luxury font-black gold-text-gradient leading-[0.85] tracking-tighter"
              style={{ fontSize: 'clamp(3.5rem, 15vw, 11rem)' }}
            >
              MANDHI
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 4.8 }}
            className="text-white/80 text-base lg:text-3xl font-light tracking-[0.1em] lg:tracking-[0.15em] mb-16 lg:mb-20 max-w-4xl mx-auto leading-relaxed italic px-4"
          >
            &ldquo;Authentic Arabian Slow-Cooking Perfected Over Decades&rdquo;
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 4.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 lg:gap-8 mb-20 lg:mb-24 w-full max-w-xs sm:max-w-none mx-auto"
          >
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-14 py-6 bg-gradient-to-r from-gold-500 to-gold-700 text-dark-900 font-black text-base tracking-[0.2em] uppercase rounded-full shadow-2xl transition-all"
            >
              Explore Menu
            </motion.a>
            <motion.a
              href="#locations"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-14 py-6 border-2 border-white/20 text-white font-black text-base tracking-[0.2em] uppercase rounded-full backdrop-blur-md transition-all"
            >
              Our Locations
            </motion.a>
          </motion.div>

          {/* Stats Bar (Mobile Optimized) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 5.8 }}
            className="grid grid-cols-3 gap-4 lg:gap-32 pt-12 lg:pt-16 border-t border-white/10 w-full"
          >
            {[
              { value: '15+', label: 'Years' },
              { value: '12', label: 'Locations' },
              { value: '50K+', label: 'Guests' },
            ].map((s) => (
              <div key={s.label} className="text-center group">
                <div className="font-sans font-black text-gold-500 text-3xl lg:text-6xl mb-1 lg:mb-3 tracking-tighter group-hover:scale-110 transition-transform duration-500">
                  {s.value}
                </div>
                <div className="text-white/40 text-[12px] lg:text-[15px] font-black tracking-[0.2em] lg:tracking-[0.4em] uppercase whitespace-nowrap">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 text-gold-500/50 flex flex-col items-center gap-2 lg:gap-3"
      >
        <span className="text-[9px] lg:text-[11px] uppercase tracking-[0.4em] font-black">Scroll</span>
        <ChevronDown className="w-5 h-5 lg:w-6 lg:h-6 text-gold-500/50" />
      </motion.div>
    </section>
  )
}
