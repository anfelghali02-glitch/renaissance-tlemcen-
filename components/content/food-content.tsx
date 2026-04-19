"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Star, X, ImageIcon } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function FoodContent() {
  const { t } = useLanguage()

  const restaurants = [
    {
      name: "Arabesque",
      cuisine: t("gastronomie_orientale"),
      description: t("arabesque_desc"),
      image: "/rooms/Restaurant_Arabesque_General_Seating_0019.jpg",
      gallery: [
        "/rooms/Arabesque 1.png",
        "/rooms/Arabesque 2.png",
        "/rooms/Arabesque 3.png",
        "/rooms/Arabesque 4.png",
        "/rooms/Restaurant_Arabesque_Dusk_0043.jpg",
        "/rooms/Restaurant_Arabesque_General_Seating_0019.jpg",
        "/rooms/Lounge_Arabesque_Day_0002.jpg"
      ],
      hours: "18:30 - 23:00",
      location: t("etage_2"),
      rating: "4.9",
      specialty: t("houmus_harira"),
    },
    {
      name: "Al Bustan",
      cuisine: t("buffet_intl"),
      description: t("albustan_desc"),
      image: "/rooms/Restaurant_Al_Bustan_0038.jpg",
      gallery: [
        "/rooms/Restaurant_Al_Bustan_0038.jpg",
        "/rooms/Restaurant_Al_Bustan_Private_Dining_0010.jpg",
        "/rooms/Restaurant_Al_Bustan_Terrace_0084.jpg",
        "/rooms/Albustan1.png",
        "/rooms/Albustan2.png"
      ],
      hours: "06:30 - 10:30 | 11:30 - 15:00 | 19:00 - 23:00 ",
      location: t("etage_1"),
      rating: "4.8",
      specialty: t("petit_dej_dej_diner"),
    },
    {
      name: "Rooftop",
      cuisine: t("cuisine_orientale"),
      description: t("rooftop_desc"),
      image: "/rooms/Rooftop1.jpg",
      gallery: [
        "/rooms/Rooftop1.jpg",
        "/rooms/Rooftop2.jpg",
        "/rooms/Rooftop3.jpg"
      ],
      hours: "17:00 - 01:00",
      location: t("terrace"),
      rating: "4.7",
      specialty: t("rooftop_specialty"),
    },
    {
      name: "Hawzi",
      cuisine: t("bar_cocktails"),
      description: t("hawzi_desc"),
      image: "/rooms/Bar hawzi.jpg",
      gallery: [
        "/rooms/Hawzi 1.png",
        "/rooms/Hawzi 2.jpg",
        "/rooms/Hawzi 3.jpg",
        "/rooms/Hawzi 4.jpg",
        "/rooms/Hawzi 5.jpg",
        "/rooms/Hawzi garden.jpg",
        "/rooms/Bar hawzi.jpg"
      ],
      hours: "08:00 - 23:30",
      location: t("terrasse_lobby"),
      rating: "4.7",
      specialty: t("rooftop_specialty"),
    },
    {
      name: "Lounge Bar Alcazar",
      cuisine: t("bar_cocktails"),
      description: t("alcazar_desc"),
      image: "/rooms/Lounge_Alcazar_0012.jpg",
      gallery: [
        "/rooms/Lounge_Alcazar_0012.jpg",
        "/rooms/Lounge_Alcazar_0019.jpg",
        "/rooms/Lounge_Alcazar_0028.jpg",
        "/rooms/Lounge_Alcazar_0083.jpg"
      ],
      hours: "16:00 - 02:00",
      location: t("etage_3"),
      rating: "4.9",
      specialty: t("grillades_cocktails"),
    },
  ]

  const [activeGallery, setActiveGallery] = useState<{ name: string, images: string[] } | null>(null)

  const toggleGallery = (restaurant: { name: string, gallery: string[] }) => {
    setActiveGallery(activeGallery?.name === restaurant.name ? null : { name: restaurant.name, images: restaurant.gallery })
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {restaurants.map((restaurant, index) => (
          <motion.div
            key={restaurant.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-card/40 to-card/5 backdrop-blur-2xl border border-glass-border/50 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <Image
                src={restaurant.image}
                alt={restaurant.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

              {/* Gallery Trigger Badge */}
              <button
                onClick={() => toggleGallery(restaurant)}
                className="absolute top-4 right-4 flex items-center gap-2 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-primary hover:bg-primary hover:text-background transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 shadow-lg border border-primary/20"
              >
                <ImageIcon className="w-4 h-4" />
                {activeGallery?.name === restaurant.name ? "Fermer Galerie" : "Voir Galerie"}
              </button>

              {/* Cuisine Type Badge */}
              <div className="absolute bottom-6 left-6">
                <span className="bg-primary/90 backdrop-blur-sm px-5 py-2 rounded-full text-background text-sm font-bold shadow-xl border border-primary/20">
                  {restaurant.cuisine}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3
                onClick={() => toggleGallery(restaurant)}
                className="font-serif text-2xl text-primary mb-2 cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-2"
              >
                {restaurant.name}
                <span className="text-xs font-sans text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                  Galerie
                </span>
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{restaurant.description}</p>

              {/* Info */}
              <div className="flex flex-wrap gap-4 mb-4 text-sm justify-between">
                <div className="flex items-start gap-1.5 text-foreground/70 flex-1 min-w-[200px]">
                  <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{restaurant.hours}</span>
                </div>
                <div className="flex items-center gap-1.5 text-foreground/70 shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{restaurant.location}</span>
                </div>
              </div>

              {/* Specialty */}
              <p className="text-xs text-primary/80 mb-2 tracking-wide">
                {restaurant.specialty}
              </p>

              {/* Inline Gallery Expansion */}
              <AnimatePresence>
                {activeGallery?.name === restaurant.name && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden mt-4"
                  >
                    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory hide-scrollbar">
                      {restaurant.gallery.map((img, i) => (
                        <div key={i} className="relative w-64 md:w-72 aspect-video flex-shrink-0 snap-center rounded-2xl overflow-hidden border border-glass-border shadow-md">
                          <Image
                            src={img}
                            alt={`${restaurant.name} photo ${i + 1}`}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-500"
                            loading={i === 0 ? "eager" : "lazy"}
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>



      {/* Room Service Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-16 p-10 rounded-[2.5rem] bg-gradient-to-r from-primary/20 via-primary/5 to-transparent backdrop-blur-xl border border-primary/30 text-center relative overflow-hidden shadow-2xl"
      >
        <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h3 className="font-serif text-3xl md:text-4xl text-primary mb-4 drop-shadow-sm flex items-center justify-center gap-3">
            <span className="w-12 h-[1px] bg-primary/50 hidden md:block"></span>
            Room Service 24h/24
            <span className="w-12 h-[1px] bg-primary/50 hidden md:block"></span>
          </h3>
          <p className="text-muted-foreground md:text-lg mb-2 max-w-xl mx-auto font-medium">
            Profitez de notre service en chambre disponible à toute heure.
          </p>
          <p className="inline-block mt-4 bg-background/60 px-6 py-3 rounded-full border border-primary/20 font-bold text-foreground text-lg shadow-sm">
            Appelez le <span className="text-primary mx-1">#0</span> depuis votre chambre
          </p>
        </div>
      </motion.div>
    </div>
  )
}
