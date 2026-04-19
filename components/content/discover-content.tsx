"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Car, Map as MapIcon, Navigation } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const categoryColors: Record<string, string> = {
  Patrimoine: "bg-amber-500/20 text-amber-300",
  Nature: "bg-emerald-500/20 text-emerald-300",
  Histoire: "bg-blue-500/20 text-blue-300",
  Culture: "bg-purple-500/20 text-purple-300",
}

export function DiscoverContent() {
  const { t } = useLanguage()

  const attractions = [
    {
      name: t("great_mosque"),
      description: t("great_mosque_desc"),
      image: "/rooms/Grande_mosquee.jpg",
      distance: "6.5 km",
      duration: "15 min",
      category: t("heritage"),
      categoryKey: "Patrimoine",
    },
    {
      name: t("beni_add_caves"),
      description: t("caves_desc"),
      image: "/rooms/Grotte_de_beni_Add.jpg",
      distance: "22 km",
      duration: "40 min",
      category: t("nature"),
      categoryKey: "Nature",
    },
    {
      name: t("mechouar_palace"),
      description: t("mechouar_desc"),
      image: "/rooms/Palais_El_Mechouar.jpg",
      distance: "6 km",
      duration: "12-15 min",
      category: t("history"),
      categoryKey: "Histoire",
    },
    {
      name: t("lalla_setti"),
      description: t("lalla_setti_desc"),
      image: "/rooms/Lala_setti_tlemcen.jpg",
      distance: "0 km",
      duration: "1 min",
      category: t("nature"),
      categoryKey: "Nature",
    },
    {
      name: t("medina"),
      description: t("medina_desc"),
      image: "/rooms/medina_de_tlemcen.jpg",
      distance: "6 km",
      duration: "15 min",
      category: t("culture"),
      categoryKey: "Culture",
    },
    {
      name: t("mansourah"),
      description: t("mansourah_desc"),
      image: "/rooms/Mosquee_de_Mansourah.jpg",
      distance: "8 km",
      duration: "15-20 min",
      category: t("heritage"),
      categoryKey: "Patrimoine",
    },
    {
      name: t("el_ourit"),
      description: t("el_ourit_desc"),
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
      distance: "12 km",
      duration: "20-25 min",
      category: t("nature"),
      categoryKey: "Nature",
    },
    {
      name: t("sidi_boumediene"),
      description: t("sidi_boumediene_desc"),
      image: "/rooms/sidi_boumdien.jpg",
      distance: "8.5 km",
      duration: "20 min",
      category: t("history"),
      categoryKey: "Histoire",
    },
    {
      name: t("honaine"),
      description: t("honaine_desc"),
      image: "/rooms/Port_Tlemcen.jpg",
      distance: "65 km",
      duration: "1h 15min",
      category: t("culture"),
      categoryKey: "Culture",
    },
  ]
  return (
    <div className="max-w-7xl mx-auto">
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-10"
      >
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t("tlemcen_description")}
        </p>
      </motion.div>

      {/* Suggested Itinerary Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-12"
      >
        <div className="rounded-3xl bg-primary/10 border border-primary/20 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
          <div className="flex-1 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4 md:gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
              <MapIcon className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-primary mb-2">Circuit Touristique Recommandé</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl">
                Explorez Tlemcen en toute simplicité ! Utilisez notre itinéraire Google Maps optimisé
                pour visiter les monuments historiques incontournables (Mechouar, Grande Mosquée, Mansourah) sans perdre de temps.
              </p>
            </div>
          </div>
          <Button
            className="w-full md:w-auto shrink-0 bg-primary hover:bg-primary/90 text-background font-medium rounded-xl px-8 shadow-lg shadow-primary/20 h-12"
            onClick={() => window.open("https://www.google.com/maps/dir/?api=1&origin=Renaissance+Tlemcen+Hotel&destination=Grottes+de+Beni+Add,+Tlemcen&waypoints=Plateau+de+Lalla+Setti,+Tlemcen%7CPalais+El+Mechouar,+Tlemcen%7CGrande+Mosquée+de+Tlemcen%7CMansourah,+Tlemcen", "_blank")}
          >
            <Navigation className="w-5 h-5 mr-3" />
            Lancer l'Itinéraire GPS
          </Button>
        </div>
      </motion.div>

      {/* Attractions Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {attractions.map((place, index) => (
          <motion.div
            key={place.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.08 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-card/30 backdrop-blur-xl border border-glass-border hover:border-primary/30 transition-all duration-500"
          >
            {/* Image */}
            <div className="relative h-48 shrink-0 overflow-hidden">
              <Image
                src={place.image}
                alt={place.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[place.categoryKey]}`}>
                  {place.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-serif text-lg text-primary mb-2">{place.name}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
                {place.description}
              </p>

              <div className="flex items-center gap-4 mb-4 text-xs text-foreground/70">
                <div className="flex items-center gap-1">
                  <Car className="w-3.5 h-3.5 text-primary" />
                  <span>{place.distance}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>{place.duration}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Concierge CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 text-center"
      >
        <h3 className="font-serif text-2xl text-primary mb-3">{t("excursion_service")}</h3>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          {t("excursion_info")}
        </p>
        <Button className="bg-primary hover:bg-primary/90 text-background font-medium rounded-xl px-8">
          {t("contact_concierge")}
        </Button>
      </motion.div>
    </div>
  )
}
