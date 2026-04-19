"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Clock, Droplets, Flame, Sparkles, Heart } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function SpaContent() {
  const { language, t } = useLanguage()

  const localT = (text: string) => {
    if (language === "fr") return text
    const dict: Record<string, Record<string, string>> = {
      // Facilities
      "Piscine": { en: "Swimming Pool", ar: "مسبح" },
      "Algérien": { en: "Algerian", ar: "جزائري" },
      "Bain à remous": { en: "Hot Tub", ar: "حوض استحمام ساخن" },
      "Salle de Fitness": { en: "Fitness Center", ar: "مركز للياقة البدنية" },
      
      // Treatments
      "Massage Relaxant": { en: "Relaxing Massage", ar: "مساج للاسترخاء" },
      "Massage à pression moyenne pour détendre le corps et favoriser le lâcher-prise.": { en: "Medium pressure massage to relax the body and promote letting go.", ar: "مساج بضغط متوسط لإرخاء الجسم وتعزيز الاسترخاء." },
      "Massage suédois": { en: "Swedish Massage", ar: "مساج سويدي" },
      "Solution rapide pour soulager courbatures, stress et tensions.": { en: "Quick solution to relieve aches, stress, and tensions.", ar: "حل سريع لتخفيف الألم والتوتر والضغط." },
      "Massage sportif": { en: "Sports Massage", ar: "مساج رياضي" },
      "Renforce le corps et les articulations, prévient crampes et déchirures.": { en: "Strengthens the body and joints, prevents cramps and tears.", ar: "يقوي الجسم والمفاصل، يمنع التشنجات والتمزق." },
      "Deep cleansing": { en: "Deep Cleansing", ar: "تنظيف عميق" },
      "Soin visage de base : extraction, gommage et masque tonifiant.": { en: "Basic facial care: extraction, scrub, and toning mask.", ar: "العناية الأساسية بالوجه: تقشير وقناع منشط." },
      "Body scrub/polish": { en: "Body Scrub/Polish", ar: "تقشير وتلميع الجسم" },
      "Exfolie et masse le corps pour une peau douce, lisse et éclatante.": { en: "Exfoliates and massages the body for soft, smooth, and glowing skin.", ar: "يقشر ويدلك الجسم لبشرة ناعمة ومشرقة." }
    }
    return dict[text]?.[language] || text
  }

  const facilities = [
    { icon: Droplets, name: localT("Piscine") },
    { icon: Flame, name: "Hammam & Sauna", desc: localT("Algérien") },
    { icon: Sparkles, name: "Jacuzzi", desc: localT("Bain à remous") },
    { icon: Heart, name: localT("Salle de Fitness"), desc: "24/24" },
  ]

  const treatmentsList = [
    {
      name: t("massage_cranien") !== "massage_cranien" ? t("massage_cranien") : "Massage Crânien/visage",
      description: t("massage_cranien_desc") !== "massage_cranien_desc" ? t("massage_cranien_desc") : "Détente crâne et aide à l’éclat du visage avec des manœuvres anti-âge.",
      duration: "20 min",
      price: "2500 DZD",
      image: "/rooms/download (3).jpg",
    },
    {
      name: localT("Massage Relaxant"),
      description: localT("Massage à pression moyenne pour détendre le corps et favoriser le lâcher-prise."),
      duration: "30 min / 60 min",
      price: "5000 DZD / 7000 DZD",
      image: "/rooms/Heated Stone Therapy - Must-See_ Heated Stone Spa for Ultimate Relaxation.jpg",
    },
    {
      name: localT("Massage suédois"),
      description: localT("Solution rapide pour soulager courbatures, stress et tensions."),
      duration: "30 min / 60 min",
      price: "5000 DZD / 7000 DZD",
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80",
    },
    {
      name: localT("Massage sportif"),
      description: localT("Renforce le corps et les articulations, prévient crampes et déchirures."),
      duration: "30 min / 60 min",
      price: "5500 DZD / 8000 DZD",
      image: "/rooms/Масса.jpg",
    },
    {
      name: localT("Deep cleansing"),
      description: localT("Soin visage de base : extraction, gommage et masque tonifiant."),
      duration: "90 min",
      price: "4500 DZD",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    },
    {
      name: localT("Body scrub/polish"),
      description: localT("Exfolie et masse le corps pour une peau douce, lisse et éclatante."),
      duration: "45 min",
      price: "2500 DZD",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Facilities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        {facilities.map((facility) => {
          const Icon = facility.icon
          return (
            <div
              key={facility.name}
              className="p-6 rounded-2xl bg-gradient-to-b from-card/40 to-card/10 backdrop-blur-2xl border border-glass-border/50 text-center hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Icon className="w-7 h-7 text-primary drop-shadow-sm" />
              </div>
              <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{facility.name}</h4>
              <p className="text-sm text-muted-foreground">{facility.desc}</p>
            </div>
          )
        })}
      </motion.div>

      {/* Treatments Grid */}
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {treatmentsList.map((treatment, index) => (
          <motion.div
            key={treatment.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-card/40 to-card/5 backdrop-blur-2xl border border-glass-border/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-700 hover:-translate-y-1"
          >
            <div className="flex flex-col md:flex-row h-full">
              {/* Image */}
              <div className="relative h-56 md:h-auto md:w-2/5 overflow-hidden shrink-0">
                <Image
                  src={treatment.image}
                  alt={treatment.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/40 to-background hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent md:hidden" />
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <h3 className="font-serif text-xl text-primary mb-2">{treatment.name}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{treatment.description}</p>

                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1.5 text-foreground/70">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{treatment.duration}</span>
                  </div>
                  <div className="text-primary font-semibold">
                    {treatment.price}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Opening Hours */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-16 p-10 rounded-[2.5rem] bg-gradient-to-b from-primary/10 to-transparent backdrop-blur-2xl border border-primary/20 text-center shadow-2xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6 shadow-inner">
               <Clock className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-3xl text-primary mb-6 drop-shadow-sm">{t("spa_hours")}</h3>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 sm:gap-12 text-base md:text-lg">
              <div className="bg-background/40 px-6 py-3 rounded-2xl border border-primary/10 shadow-sm">
                <p className="text-muted-foreground font-medium mb-1">{t("saturday_sunday")}</p>
                <p className="font-bold text-foreground text-xl tracking-wider">09:00 - 21:00</p>
              </div>
            </div>
        </div>
      </motion.div>
    </div>
  )
}
