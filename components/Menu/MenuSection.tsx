'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Utensils, Award, Flame, Star, ChevronRight, Zap } from 'lucide-react'
import { menuCategories, type MenuItem } from '@/data/menuData'

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  return (
    <section
      id="menu"
      ref={ref}
      className="relative py-40 lg:py-80 overflow-hidden bg-[#FDFBF7]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* ── Header ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-24 lg:mb-40"
        >
          <span className="inline-block text-gold-700 text-[13px] lg:text-[14px] font-black tracking-[0.4em] uppercase mb-6">
            Signature Cuisine
          </span>
          <h2 className="font-luxury font-bold text-dark-900 mb-8 px-2"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 1.1 }}>
            Exquisite <span className="gold-text-gradient animate-shimmer">Menu</span>
          </h2>
          <div className="w-24 lg:w-32 h-[2px] lg:h-[3px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-10" />
          <p className="text-dark-900/60 max-w-3xl mx-auto text-base lg:text-xl font-medium tracking-wide px-4 leading-relaxed">
            &ldquo;A culinary journey through the heart of Arabian traditions, refined for the modern palate.&rdquo;
          </p>
        </motion.div>

        {/* ── Category Toggles (Scrollable on Mobile) ─────────── */}
        <div className="flex overflow-x-auto pb-8 mb-16 lg:mb-32 no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:justify-center gap-4 lg:gap-6">
          {menuCategories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                flex-shrink-0 px-8 lg:px-10 py-4 lg:py-5 rounded-full text-[13px] lg:text-[14px] font-black uppercase tracking-[0.2em] lg:tracking-[0.25em] transition-all duration-500
                ${activeCategory === cat.id
                  ? 'bg-dark-900 text-white shadow-xl'
                  : 'bg-white text-dark-900/40 border border-dark-900/5 shadow-sm'
                }
              `}
            >
              <span className="flex items-center gap-3">
                {cat.id === 'fahm' && <Flame size={14} className={activeCategory === cat.id ? 'text-gold-500' : ''} />}
                {cat.id === 'chicken' && <Utensils size={14} className={activeCategory === cat.id ? 'text-gold-500' : ''} />}
                {cat.id === 'lamb' && <Award size={14} className={activeCategory === cat.id ? 'text-gold-500' : ''} />}
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* ── Menu Grid ───────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-10 lg:gap-16 w-full mx-auto"
          >
            {menuCategories
              .find(c => c.id === activeCategory)
              ?.items.map((item, idx) => (
                <MenuItemCard key={item.id} item={item} index={idx} />
              ))
            }
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-[32px] lg:rounded-[40px] overflow-hidden border border-dark-900/5 shadow-xl hover:shadow-2xl transition-all duration-700 flex flex-col items-center text-center h-auto w-full max-w-[420px] mx-auto"
    >
      {/* Image */}
      <div className="relative w-full h-56 lg:h-72 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Popular Badge */}
        {item.popular && (
          <div className="absolute top-4 lg:top-6 left-1/2 -translate-x-1/2 bg-gold-500 text-dark-900 text-[11px] lg:text-[12px] tracking-[0.2em] uppercase font-black px-5 lg:px-6 py-2 rounded-full shadow-2xl">
            Signature
          </div>
        )}
      </div>

      {/* Content (Centered) */}
      <div className="p-8 lg:p-14 flex flex-col items-center flex-1 w-full">
        <div className="mb-4 lg:mb-6">
          <h4 className="text-dark-900 font-black text-xl lg:text-3xl leading-tight mb-2 transition-colors group-hover:text-gold-700">
            {item.name}
          </h4>
          <p className="text-gold-700 font-arabic text-base lg:text-lg">{item.arabicName}</p>
        </div>

        <div className="w-10 lg:w-12 h-[1px] lg:h-1 bg-gold-500/20 mb-6 lg:mb-8" />

        <p className="text-dark-900/60 text-base lg:text-lg leading-relaxed mb-8 lg:mb-10 flex-1 px-2 font-medium">
          &ldquo;{item.description}&rdquo;
        </p>

        {/* Footer info */}
        <div className="w-full pt-6 lg:pt-8 border-t border-dark-900/5 flex flex-col items-center gap-4 lg:gap-6">
          <div className="flex items-center gap-4 lg:gap-6">
            <span className="font-sans font-black text-gold-700 text-2xl lg:text-3xl">{item.price}</span>
            <span className="w-px h-5 lg:h-6 bg-dark-900/10" />
            <div className="flex gap-1">
              {[...Array(item.spiceLevel)].map((_, i) => (
                <Flame key={i} className="w-3 h-3 lg:w-4 lg:h-4 text-accent-red fill-accent-red" />
              ))}
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-5 lg:py-6 bg-dark-900 text-white rounded-full text-[13px] lg:text-[14px] font-black uppercase tracking-[0.2em] lg:tracking-[0.3em] shadow-lg transition-all"
          >
            Order Now
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
