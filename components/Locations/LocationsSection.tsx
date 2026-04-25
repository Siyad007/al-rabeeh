'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Phone, Clock, ExternalLink, Navigation } from 'lucide-react'
import { locations, type Location } from '@/data/locationsData'

export default function LocationsSection() {
  const [selected, setSelected] = useState<Location>(locations[0])
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      id="locations"
      ref={ref}
      className="relative py-60 lg:py-80 overflow-hidden bg-[#FDFBF7]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ── Header ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-24 lg:mb-40"
        >
          <span className="inline-block text-gold-700 text-[13px] lg:text-[14px] font-black tracking-[0.4em] uppercase mb-6">
            Visit Us
          </span>
          <h2 className="font-luxury font-bold text-dark-900 mb-10 px-4"
            style={{ fontSize: 'clamp(3rem, 7vw, 5rem)', lineHeight: 1.1 }}>
            Our <span className="gold-text-gradient animate-shimmer">Locations</span>
          </h2>
          <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-10" />
          <p className="text-dark-900/60 max-w-3xl mx-auto text-lg lg:text-xl font-medium tracking-wide px-4">
            &ldquo;Find us at any of our premium locations across the Kingdom.&rdquo;
          </p>
        </motion.div>

        {/* ── Centered Grid ───────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {locations.map((loc) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="relative bg-white rounded-[40px] overflow-hidden border border-dark-900/5 shadow-2xl transition-all duration-500 flex flex-col items-center text-center p-10 lg:p-14"
            >
              {/* Image Circle */}
              <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-10 border-4 border-gold-500/20">
                <img 
                  src={loc.image} 
                  alt={loc.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col items-center flex-1 w-full">
                <h3 className="text-dark-900 font-black text-2xl lg:text-3xl leading-tight mb-3">
                  {loc.name}
                </h3>
                <p className="text-gold-700 font-arabic text-lg mb-8">{loc.arabicName}</p>

                <div className="w-12 h-1 bg-gold-500/20 mb-8" />

                <div className="space-y-6 w-full text-center">
                  <div className="flex flex-col items-center gap-2 text-dark-900/60 text-base">
                    <MapPin size={20} className="text-gold-500 mb-1" />
                    <span className="max-w-[240px] leading-relaxed">{loc.address}</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-dark-900/60 text-base">
                    <Phone size={20} className="text-gold-500 mb-1" />
                    <span className="font-bold">{loc.phone}</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-dark-900/60 text-base">
                    <Clock size={20} className="text-gold-500 mb-1" />
                    <span>{loc.hours.weekday}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-12 flex flex-col w-full gap-4">
                  <motion.a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-3 px-8 py-5 bg-dark-900 text-white rounded-full text-[13px] lg:text-[14px] font-black uppercase tracking-widest shadow-xl"
                  >
                    <Navigation size={14} />
                    Get Directions
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
