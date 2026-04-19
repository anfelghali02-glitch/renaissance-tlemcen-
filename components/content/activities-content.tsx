"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, Dumbbell, Activity, Trophy, Music, Wind } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function ActivitiesContent() {
  const { t } = useLanguage()

  const activities = [
    {
      name: t("yoga_class"),
      description: t("yoga_desc"),
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
      schedule: "Samedi - 16h00", // Hardcoded schedules unless we map them
      duration: "60 min",
      icon: Wind,
    },
    {
      name: t("pilates"),
      description: t("pilates_desc"),
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
      schedule: "Samedi - 16h00",
      duration: "60 min",
      icon: Activity,
    },
    {
      name: t("tennis"),
      description: t("tennis_desc"),
      image: "https://images.unsplash.com/photo-1599586120429-48281b6f0ece?w=800&q=80",
      schedule: "8h00 - 20h00",
      duration: "1h/Séance",
      capacity: "2-4 pers.",
      icon: Trophy,
    },
    {
      name: t("body_summer"),
      description: t("body_summer_desc"),
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
      schedule: "Sur demande",
      duration: "Sur mesure",
      capacity: "Individuel",
      icon: Dumbbell,
    },
    {
      name: t("danse_orientale"),
      description: t("danse_orientale_desc"),
      image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=800&q=80",
      schedule: "Samedi - 13h00",
      duration: "60 min",
      icon: Music,
    },
  ]

  const upcomingEvents = [
    {
      date: "15",
      month: t("apr"),
      title: t("gala_dinner"),
      description: t("gala_desc"),
    },
    {
      date: "22",
      month: t("apr"),
      title: t("pastry_workshop"),
      description: t("pastry_desc"),
    },
    {
      date: "01",
      month: t("may"),
      title: t("wellness_day"),
      description: t("wellness_desc"),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto">
      {/* Activities Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={activity.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-card/30 backdrop-blur-xl border border-glass-border hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative h-48 sm:h-auto sm:w-2/5 overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80 hidden sm:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent sm:hidden" />

                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-primary/90 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-background" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <h3 className="font-serif text-xl text-primary mb-2">{activity.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {activity.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-4 text-xs">
                    <div className="flex items-center gap-1 text-foreground/70 bg-muted/30 px-2 py-1 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{activity.schedule}</span>
                    </div>
                    <div className="flex items-center gap-1 text-foreground/70 bg-muted/30 px-2 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>{activity.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-foreground/70 bg-muted/30 px-2 py-1 rounded-lg">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      <span>{activity.capacity}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="border-glass-border hover:bg-primary hover:text-background hover:border-primary rounded-xl text-sm"
                  >
                    {t("register")}
                  </Button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
      {/* Reservations */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-12 p-8 rounded-3xl bg-card/30 backdrop-blur-xl border border-glass-border text-center"
      >
        <h3 className="font-serif text-xl text-primary mb-4">Reservations</h3>
        <div className="flex flex-wrap justify-center gap-8 text-sm">
          <div>
            <p className="font-semibold text-foreground">Infoline : 043 40 11 11 </p>
            <p className="font-semibold text-foreground">Sur place au SPA</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
