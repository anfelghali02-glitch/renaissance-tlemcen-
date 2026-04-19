"use client"

import { motion } from "framer-motion"
import { 
  Bed, 
  UtensilsCrossed, 
  Leaf, 
  Map, 
  Bell, 
  Calendar, 
  Phone, 
  Star 
} from "lucide-react"
import type { ServiceType } from "@/app/page"
import { useLanguage } from "@/contexts/language-context"

interface ServiceMenuProps {
  onServiceSelect: (service: ServiceType) => void
}

const services = [
  { id: "rooms" as const, icon: Bed, labelKey: "rooms", descKey: "rooms_desc" },
  { id: "food" as const, icon: UtensilsCrossed, labelKey: "dining", descKey: "dining_desc" },
  { id: "spa" as const, icon: Leaf, labelKey: "spa", descKey: "spa_desc" },
  { id: "discover" as const, icon: Map, labelKey: "discover", descKey: "discover_desc" },
  { id: "services" as const, icon: Bell, labelKey: "services", descKey: "services_desc" },
  { id: "activities" as const, icon: Calendar, labelKey: "activities", descKey: "activities_desc" },
  { id: "contact" as const, icon: Phone, labelKey: "contact", descKey: "contact_desc" },
  { id: "reviews" as const, icon: Star, labelKey: "reviews", descKey: "reviews_desc" },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 4.5,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
}

export function ServiceMenu({ onServiceSelect }: ServiceMenuProps) {
  const { t, dir } = useLanguage()
  
  return (
    <section className="relative z-10 -mt-16 px-4 pb-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.button
                key={service.id}
                variants={item}
                whileHover={{ 
                  scale: 1.03, 
                  y: -8,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onServiceSelect(service.id)}
                className="group relative overflow-hidden rounded-3xl bg-card/40 backdrop-blur-xl border border-glass-border p-6 md:p-8 text-left transition-all duration-500 hover:border-primary/40 hover:bg-card/60 hover:shadow-[0_0_60px_rgba(245,230,200,0.1)]"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
                
                {/* Icon */}
                <div className="relative mb-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 md:w-7 md:h-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </div>

                {/* Text */}
                <div className="relative">
                  <h3 className="font-serif text-base md:text-lg text-foreground mb-1 tracking-wide">
                    {t(service.labelKey)}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground font-light">
                    {t(service.descKey)}
                  </p>
                </div>

                {/* Arrow indicator */}
                <motion.div 
                  className={`absolute bottom-6 ${dir === 'rtl' ? 'left-6' : 'right-6'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  initial={{ x: dir === 'rtl' ? 10 : -10 }}
                  whileHover={{ x: 0 }}
                >
                  <svg className={`w-5 h-5 text-primary ${dir === 'rtl' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </motion.button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
