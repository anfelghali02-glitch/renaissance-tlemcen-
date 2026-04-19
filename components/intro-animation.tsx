"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"

interface IntroAnimationProps {
  show: boolean
}

export function IntroAnimation({ show }: IntroAnimationProps) {
  const { t } = useLanguage()
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="relative">
            {/* Decorative elements */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute -inset-32 rounded-full border border-primary/30"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.05 }}
              transition={{ duration: 1.8, delay: 0.2, ease: "easeOut" }}
              className="absolute -inset-48 rounded-full border border-primary/20"
            />
            
            {/* Main text */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeOut" }}
              >
                <h1 className="font-serif text-[1rem] flex sm:text-2xl md:text-4xl lg:text-5xl text-primary tracking-[0.15em] sm:tracking-[0.25em] whitespace-nowrap">
                  RENAISSANCE TLEMCEN
                </h1>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="mt-4"
              >
                <span className="text-sm tracking-[0.3em] text-muted-foreground font-light uppercase">
                  {t('digital_concierge')}
                </span>
              </motion.div>
            </motion.div>

            {/* Animated cursor */}
            <motion.span
              className="absolute -right-4 top-0 h-8 md:h-12 w-0.5 bg-primary"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
