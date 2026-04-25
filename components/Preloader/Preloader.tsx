'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        >
          {/* Animated Background Glow */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.35, 0.15] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px]"
              style={{ background: 'radial-gradient(circle, #D4A574 0%, transparent 70%)' }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center">
            {/* SVG Mandhi Drawing Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <svg
                width="160"
                height="160"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto"
              >
                {/* Plate outer */}
                <motion.circle
                  cx="100" cy="120" r="70"
                  stroke="#D4A574" strokeWidth="2.5" fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                />
                {/* Plate inner ring */}
                <motion.circle
                  cx="100" cy="120" r="58"
                  stroke="#D4A574" strokeWidth="1" fill="none" opacity={0.4}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                {/* Rice base */}
                <motion.ellipse
                  cx="100" cy="122" rx="45" ry="25"
                  fill="#D4A574"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.2, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                />
                {/* Chicken shape */}
                <motion.path
                  d="M100 92 Q84 97 80 112 Q80 124 92 128 Q100 131 108 128 Q120 124 120 112 Q116 97 100 92Z"
                  fill="#D4A574"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1.2, delay: 1.3 }}
                />
                {/* Steam lines */}
                {[0, 1, 2].map((i) => (
                  <motion.path
                    key={i}
                    d={`M${85 + i * 15} 72 Q${88 + i * 15} 55 ${85 + i * 15} 35`}
                    stroke="#D4A574"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0, 1, 0],
                      opacity: [0, 0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      delay: 1.8 + i * 0.2,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                    }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Brand Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mb-4"
            >
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="font-luxury text-6xl md:text-8xl font-bold text-white tracking-wider"
                style={{ textShadow: '0 0 60px rgba(212,165,116,0.4)' }}
              >
                AL-RABEEH
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="font-luxury text-4xl md:text-6xl font-bold text-gold-500 tracking-[0.15em]"
                style={{ textShadow: '0 0 60px rgba(212,165,116,0.4)' }}
              >
                MANDHI
              </motion.h2>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="text-white/40 text-xs tracking-[0.3em] uppercase mb-10"
            >
              Authentic Arabian Flavors
            </motion.p>

            {/* Loading Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 2 }}
              className="w-52 h-[3px] bg-white/10 rounded-full mx-auto overflow-hidden"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.8, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-gold-500 to-gold-700 rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
