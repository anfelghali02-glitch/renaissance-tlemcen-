"use client"

import { useState, useEffect } from "react"
import { LanguageProvider } from "@/contexts/language-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { IntroAnimation } from "@/components/intro-animation"
import { HeroSection } from "@/components/hero-section"
import { WeatherWidget } from "@/components/weather-widget"
import { ServiceMenu } from "@/components/service-menu"
import dynamic from "next/dynamic"

const ServiceOverlay = dynamic(() => import("@/components/service-overlay").then(mod => mod.ServiceOverlay), { ssr: false })

export type ServiceType = 
  | "rooms" 
  | "food" 
  | "spa" 
  | "discover" 
  | "services" 
  | "activities" 
  | "contact" 
  | "reviews" 
  | null

export default function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [activeService, setActiveService] = useState<ServiceType>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false)
    }, 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <LanguageProvider>
      <main className="min-h-screen overflow-x-hidden">
        <LanguageSwitcher />
        <IntroAnimation show={showIntro} />
        
        <HeroSection>
          <WeatherWidget />
        </HeroSection>

        <ServiceMenu onServiceSelect={setActiveService} />

        <ServiceOverlay 
          activeService={activeService} 
          onClose={() => setActiveService(null)} 
        />
      </main>
    </LanguageProvider>
  )
}
