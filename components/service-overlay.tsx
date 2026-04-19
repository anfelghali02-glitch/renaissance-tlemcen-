"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { useEffect } from "react"
import dynamic from "next/dynamic"
import type { ServiceType } from "@/app/page"
import { useLanguage } from "@/contexts/language-context"

// Dynamically import content components for Code Splitting
const RoomsContent = dynamic(() => import("@/components/content/rooms-content").then(mod => mod.RoomsContent))
const FoodContent = dynamic(() => import("@/components/content/food-content").then(mod => mod.FoodContent))
const SpaContent = dynamic(() => import("@/components/content/spa-content").then(mod => mod.SpaContent))
const DiscoverContent = dynamic(() => import("@/components/content/discover-content").then(mod => mod.DiscoverContent))
const ServicesContent = dynamic(() => import("@/components/content/services-content").then(mod => mod.ServicesContent))
const ActivitiesContent = dynamic(() => import("@/components/content/activities-content").then(mod => mod.ActivitiesContent))
const ContactContent = dynamic(() => import("@/components/content/contact-content").then(mod => mod.ContactContent))
const ReviewsContent = dynamic(() => import("@/components/content/reviews-content").then(mod => mod.ReviewsContent))

interface ServiceOverlayProps {
  activeService: ServiceType
  onClose: () => void
}

const serviceComponents: Record<Exclude<ServiceType, null>, React.ComponentType> = {
  rooms: RoomsContent,
  food: FoodContent,
  spa: SpaContent,
  discover: DiscoverContent,
  services: ServicesContent,
  activities: ActivitiesContent,
  contact: ContactContent,
  reviews: ReviewsContent,
}

const serviceTitles: Record<Exclude<ServiceType, null>, { titleKey: string; subtitleKey: string }> = {
  rooms: { titleKey: "our_rooms", subtitleKey: "rooms_intro" },
  food: { titleKey: "our_restaurants", subtitleKey: "dining_intro" },
  spa: { titleKey: "spa_wellness", subtitleKey: "spa_intro" },
  discover: { titleKey: "discover_tlemcen", subtitleKey: "discover_intro" },
  services: { titleKey: "hotel_services", subtitleKey: "services_intro" },
  activities: { titleKey: "activities_title", subtitleKey: "activities_intro" },
  contact: { titleKey: "contact_us", subtitleKey: "contact_intro" },
  reviews: { titleKey: "guest_reviews", subtitleKey: "reviews_intro" },
}

export function ServiceOverlay({ activeService, onClose }: ServiceOverlayProps) {
  const { t, dir } = useLanguage()
  
  useEffect(() => {
    if (activeService) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [activeService])

  const ContentComponent = activeService ? serviceComponents[activeService] : null
  const serviceInfo = activeService ? serviceTitles[activeService] : null

  return (
    <AnimatePresence>
      {activeService && ContentComponent && serviceInfo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-background/98 backdrop-blur-xl overflow-y-auto"
        >
          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            onClick={onClose}
            className={`fixed top-6 ${dir === 'rtl' ? 'left-6' : 'right-6'} z-50 w-12 h-12 rounded-full bg-card/50 backdrop-blur-xl border border-glass-border flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all duration-300`}
          >
            <X className="w-6 h-6" />
          </motion.button>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="min-h-screen px-4 py-20 md:py-24"
          >
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="font-serif text-3xl md:text-5xl text-primary mb-4 tracking-wide">
                  {t(serviceInfo.titleKey)}
                </h2>
                <p className="text-muted-foreground font-light max-w-xl mx-auto">
                  {t(serviceInfo.subtitleKey)}
                </p>
              </motion.div>

              {/* Decorative Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-8"
              />
            </div>

            {/* Dynamic Content */}
            <ContentComponent />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
