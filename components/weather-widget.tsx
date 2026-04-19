"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Sun, Cloud, CloudRain, CloudSun, Clock, MapPin, Droplets, Wind, X, Loader2 } from "lucide-react"

type DailyWeather = {
  day: string
  shortDay: string
  temp: number
  min: number
  icon: any
  condition: string
  humidity: string
  wind: string
}

const getWeatherInfo = (code: number) => {
  if (code === 0) return { icon: Sun, condition: "Ensoleillé" }
  if (code === 1 || code === 2) return { icon: CloudSun, condition: "Mitigé" }
  if (code === 3) return { icon: Cloud, condition: "Couvert" }
  if (code >= 40 && code < 50) return { icon: Cloud, condition: "Brouillard" }
  if (code >= 50 && code < 70) return { icon: CloudRain, condition: "Pluvieux" }
  if (code >= 70 && code < 80) return { icon: Cloud, condition: "Neige" }
  if (code >= 80 && code < 90) return { icon: CloudRain, condition: "Averses" }
  if (code >= 90) return { icon: CloudRain, condition: "Orage" }
  return { icon: Sun, condition: "Ensoleillé" }
}

export function WeatherWidget() {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState(new Date())
  const [showDetails, setShowDetails] = useState(false)
  const [weatherData, setWeatherData] = useState<DailyWeather[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    const fetchWeather = async () => {
      try {
        const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=34.8783&longitude=-1.315&daily=weathercode,temperature_2m_max,temperature_2m_min,windspeed_10m_max,precipitation_probability_max&timezone=auto")
        const data = await res.json()
        
        const formattedData: DailyWeather[] = data.daily.time.map((timeStr: string, index: number) => {
          const date = new Date(timeStr)
          const fullDay = date.toLocaleDateString("fr-FR", { weekday: "long" })
          const { icon, condition } = getWeatherInfo(data.daily.weathercode[index])
          
          return {
            day: fullDay.charAt(0).toUpperCase() + fullDay.slice(1),
            shortDay: fullDay.substring(0, 3).toUpperCase(),
            temp: Math.round(data.daily.temperature_2m_max[index]),
            min: Math.round(data.daily.temperature_2m_min[index]),
            icon,
            condition,
            humidity: `${data.daily.precipitation_probability_max[index]}%`,
            wind: `${Math.round(data.daily.windspeed_10m_max[index])} km/h`
          }
        })
        
        setWeatherData(formattedData)
        setLoading(false)
      } catch (error) {
        console.error("Failed to fetch weather", error)
        setLoading(false)
      }
    }

    fetchWeather()
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full px-4 max-w-6xl mx-auto">
      <div className="flex gap-3 md:gap-4 overflow-x-auto pb-4 scrollbar-hide items-center justify-start sm:justify-center px-2">
        
        {/* Live Clock Feature */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 4.2, duration: 0.5 }}
           className="flex-shrink-0 min-w-[120px] md:min-w-[150px] h-[90px] md:h-[100px] rounded-2xl bg-primary/20 backdrop-blur-2xl border border-primary/30 p-3 text-center flex flex-col justify-center shadow-xl cursor-default"
        >
          {mounted ? (
            <>
              <span className="text-xs md:text-sm text-primary uppercase tracking-widest mb-0.5 font-semibold flex items-center justify-center gap-1.5 drop-shadow-md">
                 <Clock className="w-3.5 h-3.5" /> Tlemcen
              </span>
              <span className="text-2xl md:text-4xl font-serif font-bold text-white tracking-widest drop-shadow-xl">
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </>
          ) : (
             <div className="animate-pulse flex flex-col items-center">
                 <div className="h-3 w-16 bg-primary/20 rounded mb-3"></div>
                 <div className="h-6 w-20 bg-primary/10 rounded"></div>
             </div>
          )}
        </motion.div>

        {/* Vertical Divider */}
        <div className="hidden sm:block w-px h-16 bg-glass-border mx-1" />

        {/* Weather Days */}
        {loading ? (
          <div className="flex items-center justify-center p-4 min-h-[110px] min-w-[200px]">
            <Loader2 className="w-8 h-8 animate-spin text-primary/60" />
          </div>
        ) : (
          weatherData.map((day, index) => {
            const Icon = day.icon
            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4.3 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => setShowDetails(true)}
                className="flex-shrink-0 min-w-[75px] md:min-w-[90px] h-[90px] md:h-[100px] rounded-2xl bg-card/40 backdrop-blur-2xl border border-glass-border hover:border-primary/50 text-center transition-colors hover:bg-card/70 cursor-pointer shadow-lg relative group overflow-hidden flex flex-col justify-center items-center p-2"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] md:text-xs text-foreground/90 uppercase tracking-widest font-bold block truncate mb-1">
                  {day.shortDay}
                </span>
                <Icon className="w-6 h-6 md:w-8 md:h-8 mx-auto text-primary drop-shadow-md group-hover:scale-110 transition-transform" />
                <span className="text-base md:text-lg font-black text-white drop-shadow-lg block mt-1">
                  {day.temp}°
                </span>
              </motion.div>
            )
          })
        )}
      </div>

      {/* Details Modal */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
              onClick={() => setShowDetails(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl bg-card/95 backdrop-blur-2xl border border-glass-border rounded-3xl p-6 md:p-10 shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <button
                  onClick={() => setShowDetails(false)}
                  className="absolute top-6 right-6 p-2 rounded-full hover:bg-primary/20 transition-colors"
                  aria-label="Fermer"
                >
                  <X className="w-6 h-6 text-foreground" />
                </button>

                <div className="flex items-center justify-center gap-3 mb-8">
                   <MapPin className="w-6 h-6 text-primary" />
                   <h2 className="text-2xl md:text-3xl font-serif text-primary text-center">Tlemcen • Semaine</h2>
                </div>

                <div className="space-y-3">
                  {weatherData.map((day) => {
                    const Icon = day.icon
                    return (
                      <div key={day.day} className="flex flex-wrap md:flex-nowrap items-center justify-between p-4 md:p-5 rounded-2xl bg-background/50 border border-primary/10 hover:border-primary/30 transition-colors">
                        <div className="flex items-center gap-4 w-1/2 md:w-1/3">
                          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                             <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                          </div>
                          <span className="font-semibold text-foreground md:text-lg">{day.day}</span>
                        </div>
                        
                        <div className="w-full order-last md:order-none md:w-1/3 mt-4 md:mt-0 text-center flex items-center justify-center gap-6 md:block">
                          <span className="text-sm font-medium text-primary/80 block md:mb-1">{day.condition}</span>
                          <div className="flex md:hidden items-center gap-4 text-xs font-medium">
                             <span className="flex items-center gap-1 text-blue-400"><Droplets className="w-3 h-3"/> {day.humidity}</span>
                             <span className="flex items-center gap-1 text-muted-foreground"><Wind className="w-3 h-3"/> {day.wind}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-6 w-1/2 md:w-1/3 text-sm md:text-base">
                          <div className="hidden md:flex items-center gap-1.5 text-blue-400">
                            <Droplets className="w-4 h-4" />
                            <span>{day.humidity}</span>
                          </div>
                          <div className="hidden md:flex items-center gap-1.5 text-muted-foreground mr-4">
                            <Wind className="w-4 h-4" />
                            <span>{day.wind}</span>
                          </div>
                          <div className="font-bold whitespace-nowrap text-lg">
                            <span className="text-muted-foreground font-normal">{day.min}°</span> <span className="text-primary/50 font-light mx-0.5">/</span> {day.temp}°
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
