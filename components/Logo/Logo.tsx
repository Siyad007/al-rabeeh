'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'small' | 'medium' | 'large'
  theme?: 'light' | 'dark'
}

export default function Logo({ size = 'medium', theme = 'light' }: LogoProps) {
  const isLarge = size === 'large'
  const isSmall = size === 'small'
  
  const textColor = theme === 'dark' ? 'text-dark-900' : 'text-white'
  const subColor = theme === 'dark' ? 'text-dark-900/40' : 'text-gold-500/80'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-3 group cursor-pointer"
    >
      <div className={`relative ${isLarge ? 'w-20 h-20' : isSmall ? 'w-9 h-9' : 'w-14 h-14'}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold-500/20" />
          <path d="M50 15 L85 50 L50 85 L15 50 Z" fill="currentColor" className="text-gold-500" />
          <circle cx="50" cy="50" r="8" fill="currentColor" className={textColor} />
        </svg>
      </div>
      
      <div className="flex flex-col -space-y-1">
        <span className={`font-luxury font-black tracking-[0.2em] uppercase leading-none transition-colors ${textColor} ${isLarge ? 'text-4xl' : isSmall ? 'text-lg' : 'text-2xl'}`}>
          AL-RABEEH
        </span>
        <span className={`font-luxury font-bold tracking-[0.5em] uppercase leading-none transition-colors ${subColor} ${isLarge ? 'text-base' : isSmall ? 'text-[10px]' : 'text-[13px]'}`}>
          MANDHI
        </span>
      </div>
    </motion.div>
  )
}
