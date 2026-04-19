"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"
import type { ReactNode } from "react"

interface HeroSectionProps {
  children?: ReactNode
}

export function HeroSection({ children }: HeroSectionProps) {
  const { t } = useLanguage()
  return (
    <section className="relative min-h-[100dvh] h-auto flex flex-col justify-between overflow-hidden pb-4">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/rooms/Exterior_Night_7462.jpg"
          alt="Renaissance Tlemcen Hotel Exterior"
          fill
          className="object-cover"
          priority
        />
        {/* Advanced Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/40 to-background/80 mix-blend-multiply" />
      </div>

      {/* Top Nav Area: Logo */}
      <div className="relative z-10 w-full px-6 pt-10 flex justify-center md:justify-start">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.5 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <Image
            src="/rooms/Logo.png"
            alt="Renaissance Logo"
            width={180}
            height={60}
            className="brightness-0 invert opacity-95 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-transform duration-700 hover:scale-105 relative z-10"
            priority
          />
        </motion.div>
      </div>

      {/* Center Cinematic Welcome */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center mt-6 lg:mt-[-2vh] py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 3.7, ease: "easeOut" }}
          className="mb-4"
        >
          <p className="text-xs md:text-sm tracking-[0.3em] md:tracking-[0.4em] text-primary/90 font-semibold uppercase mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {t("five_star_hotel") !== "five_star_hotel" ? t("five_star_hotel") : "Hôtel 5 Étoiles"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[6.5rem] leading-[1.1] text-white tracking-wide mb-6 drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)]">
            Renaissance<br />Tlemcen
          </h1>
          <div className="w-24 h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-6 opacity-80" />
          <p className="text-xs md:text-sm tracking-[0.3em] text-white/80 font-medium uppercase drop-shadow-lg">
            {t('digital_concierge')}
          </p>
        </motion.div>
      </div>

      {/* Bottom Utility Area (Weather & Time) */}
      <div className="relative z-10 w-full flex flex-col items-center pb-4 md:pb-6 bg-gradient-to-t from-background via-background/80 to-transparent pt-4 md:pt-8 mt-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4.2 }}
          className="w-full flex-shrink-0"
        >
          {children}
        </motion.div>

        {/* Scroll Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="mt-8 flex flex-col items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-[10px] md:text-xs tracking-[0.3em] text-primary/60 font-medium uppercase">{t('discover')}</span>
          <div className="p-3 rounded-full border border-primary/20 bg-background/30 backdrop-blur-sm">
            <motion.svg
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-5 text-primary/90 shadow-sm"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
