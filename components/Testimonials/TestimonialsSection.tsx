'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, ChevronLeft, ChevronRight, Globe } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { testimonials, type Testimonial } from '@/data/testimonialsData'

import 'swiper/css'
import 'swiper/css/pagination'

export default function TestimonialsSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [swiperInst, setSwiperInst] = useState<SwiperType | null>(null)

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-40 lg:py-80 overflow-hidden bg-[#FDFBF7]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* ── Header ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-24 lg:mb-48"
        >
          <span className="inline-block text-gold-700 text-[13px] lg:text-[14px] font-black tracking-[0.4em] uppercase mb-6">
            Guest Experiences
          </span>
          <h2 className="font-luxury font-bold text-dark-900 mb-8 px-2"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 1.1 }}>
            What Our <span className="gold-text-gradient animate-shimmer">Guests Say</span>
          </h2>
          <div className="w-24 lg:w-32 h-[2px] lg:h-[3px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mb-10" />

          {/* Rating */}
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-gold-500 text-gold-500" />
              ))}
            </div>
            <div className="flex items-center gap-3 lg:gap-4">
              <span className="text-dark-900 font-black text-2xl lg:text-3xl">4.9 / 5.0</span>
              <span className="w-px h-5 lg:h-6 bg-dark-900/10" />
              <span className="text-dark-900/40 text-[12px] lg:text-sm font-black tracking-widest">1,200+ REVIEWS</span>
            </div>
          </div>
        </motion.div>

        {/* ── Carousel ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mb-24 lg:mb-40"
        >
          <Swiper
            onSwiper={setSwiperInst}
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="testimonial-swiper !pb-20 lg:!pb-24"
          >
            {testimonials.map(t => (
              <SwiperSlide key={t.id}>
                <TestimonialCard testimonial={t} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom nav */}
          <div className="flex justify-center gap-6 lg:gap-8 mt-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => swiperInst?.slidePrev()}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white border border-dark-900/10 shadow-md flex items-center justify-center text-dark-900/40"
            >
              <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => swiperInst?.slideNext()}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white border border-dark-900/10 shadow-md flex items-center justify-center text-dark-900/40"
            >
              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
            </motion.button>
          </div>
        </motion.div>

        {/* ── Stats (Mobile Optimized) ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-16 max-w-7xl mx-auto pb-40 lg:pb-60"
        >
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '50K+', label: 'Happy Customers' },
            { value: '12', label: 'Royal Locations' },
            { value: '4.9', label: 'Average Rating' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              className="text-center p-10 lg:p-16 rounded-[32px] lg:rounded-[40px] bg-white border border-dark-900/5 shadow-xl transition-all"
            >
              <div className="font-sans font-black text-gold-700 mb-2 lg:mb-4"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
                {s.value}
              </div>
              <div className="text-dark-900/50 text-[13px] lg:text-[14px] font-black tracking-[0.3em] uppercase leading-relaxed">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────── Testimonial Card ─────────── */
function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  const [showArabic, setShowArabic] = useState(false)

  return (
    <div 
      className="relative bg-white rounded-[32px] lg:rounded-[40px] p-10 lg:p-16 min-h-[440px] flex flex-col items-center text-center border border-dark-900/5 shadow-xl h-full"
    >
      {/* Decorative quote */}
      <div className="mb-8 lg:mb-10 text-gold-500/20">
        <Quote className="w-12 h-12 lg:w-16 lg:h-16" strokeWidth={1} />
      </div>

      {/* Profile */}
      <div className="flex flex-col items-center mb-8 lg:mb-10">
        <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl lg:rounded-3xl bg-gold-500/10 flex items-center justify-center text-gold-700 font-black text-xl lg:text-2xl border border-gold-500/20 mb-4 lg:mb-6 shadow-inner">
          {t.name.charAt(0)}
        </div>
        <div>
          <h4 className="text-dark-900 font-black text-xl lg:text-2xl leading-tight mb-2">
            {showArabic ? t.arabicName : t.name}
          </h4>
          <p className="text-gold-700/80 text-sm font-arabic mb-4 tracking-wide">
            {showArabic ? t.name : t.arabicName}
          </p>
          <div className="flex gap-1 justify-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 lg:w-5 lg:h-5 fill-gold-500 text-gold-500" />
            ))}
          </div>
        </div>
      </div>

      <p className="text-dark-900/80 text-base lg:text-xl leading-relaxed font-medium relative z-10 flex-1 mb-10 lg:mb-12">
        &ldquo;{showArabic ? t.arabicText : t.text}&rdquo;
      </p>

      {/* Footer info */}
      <div className="mt-auto pt-8 border-t border-dark-900/5 w-full flex flex-col items-center gap-4 lg:gap-6">
        <div className="flex items-center gap-3 text-dark-900/40 text-[12px] lg:text-[13px] font-black tracking-widest uppercase">
          <span>{t.location}</span>
          <span className="w-1 h-1 rounded-full bg-gold-500/40" />
          <span>{t.date}</span>
        </div>
        
        <button 
          onClick={() => setShowArabic(!showArabic)}
          className="text-gold-700 text-[12px] lg:text-[13px] font-black uppercase tracking-[0.2em] py-2 border-b-2 border-transparent hover:border-gold-500"
        >
          {showArabic ? 'View English' : 'عرض بالعربية'}
        </button>
      </div>
    </div>
  )
}
