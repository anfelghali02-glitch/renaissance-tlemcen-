"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Car,
  Shirt,
  Briefcase,
  Plane,
  Gift,
  Wifi,
  Key,
  Clock,
  Phone,
  UtensilsCrossed
} from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const services = [
  {
    icon: Shirt,
    name: "Pressing",
    description: "Service de pressing express disponible pour tous vos vêtements pendant votre séjour.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Car,
    name: "Parking",
    description: "Parking sécurisé et disponible pour garantir la tranquillité de nos hôtes.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Plane,
    name: "Navette Hôtel Aéroport",
    description: "Transferts privés et navettes vers l'aéroport pour faciliter tous vos déplacements.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: UtensilsCrossed,
    name: "Room Service",
    description: "Service en chambre disponible pour déguster nos mets dans l'intimité de votre chambre.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Briefcase,
    name: "Business Center et Banque",
    description: "Espace professionnel entièrement équipé et accès aux services bancaires pour vos affaires.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Key,
    name: "Coffre-fort dans les chambres",
    description: "Garantissez la sécurité de vos objets de valeur dans le coffre-fort de votre chambre.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Wifi,
    name: "WiFi",
    description: "Connexion internet haut débit gratuite pour rester toujours connecté.",
    action: "Réception pour plus d'info ou réservation",
  },
  {
    icon: Gift,
    name: "Boutique Cadeaux",
    description: "Découvrez notre sélection de souvenirs exclusifs, produits locaux et artisanat.",
    action: "Réception pour plus d'info ou réservation",
  },
]

export function ServicesContent() {
  const { language } = useLanguage()

  const localT = (text: string) => {
    if (language === "fr") return text
    const dict: Record<string, Record<string, string>> = {
      // Names
      "Pressing": { en: "Laundry & Dry Cleaning", ar: "خدمة غسيل الملابس" },
      "Parking": { en: "Parking", ar: "موقف سيارات" },
      "Navette Hôtel Aéroport": { en: "Airport Shuttle", ar: "نقل من وإلى المطار" },
      "Room Service": { en: "Room Service", ar: "خدمة الغرف" },
      "Business Center et Banque": { en: "Business Center & Bank", ar: "مركز أعمال وبنك" },
      "Coffre-fort dans les chambres": { en: "In-Room Safe", ar: "خزنة في الغرفة" },
      "WiFi": { en: "WiFi", ar: "واي فاي" },
      "Boutique Cadeaux": { en: "Gift Shop", ar: "متجر هدايا" },
      
      // Descriptions
      "Service de pressing express disponible pour tous vos vêtements pendant votre séjour.": { en: "Express laundry and dry cleaning service available for all your clothes during your stay.", ar: "خدمة غسيل وكي سريعة متوفرة لجميع ملابسك أثناء إقامتك." },
      "Parking sécurisé et disponible pour garantir la tranquillité de nos hôtes.": { en: "Secure parking available to ensure the peace of mind of our guests.", ar: "موقف سيارات آمن ومتاح لضمان راحة بال ضيوفنا." },
      "Transferts privés et navettes vers l'aéroport pour faciliter tous vos déplacements.": { en: "Private transfers and airport shuttles to facilitate all your travel needs.", ar: "انتقالات خاصة وحافلات نقل إلى المطار لتسهيل جميع تنقلاتك." },
      "Service en chambre disponible pour déguster nos mets dans l'intimité de votre chambre.": { en: "Room service available to enjoy our dishes in the privacy of your room.", ar: "خدمة الغرف متوفرة للاستمتاع بأطباقنا في خصوصية غرفتك." },
      "Espace professionnel entièrement équipé et accès aux services bancaires pour vos affaires.": { en: "Fully equipped professional space and access to banking services for your business.", ar: "مساحة مهنية مجهزة بالكامل وإمكانية الوصول إلى الخدمات المصرفية لأعمالك." },
      "Garantissez la sécurité de vos objets de valeur dans le coffre-fort de votre chambre.": { en: "Ensure the security of your valuables in your in-room safe.", ar: "تأكد من سلامة مقتنياتك الثمينة في خزنة غرفتك." },
      "Connexion internet haut débit gratuite pour rester toujours connecté.": { en: "Free high-speed internet connection to always stay connected.", ar: "اتصال إنترنت عالي السرعة مجاني للبقاء على اتصال دائم." },
      "Découvrez notre sélection de souvenirs exclusifs, produits locaux et artisanat.": { en: "Discover our selection of exclusive souvenirs, local products, and crafts.", ar: "اكتشف مجموعتنا المختارة من الهدايا التذكارية الحصرية والمنتجات المحلية والحرف اليدوية." },
      
      // Actions
      "Réception pour plus d'info ou réservation": { en: "Contact Reception for info or booking", ar: "اتصل بمكتب الاستقبال للمعلومات أو الحجز" },
      "Conciergerie": { en: "Concierge", ar: "الاستعلامات" },
      "Appelez le 0 depuis votre chambre": { en: "Dial 0 from your room", ar: "اتصل بصفر من غرفتك" },
      "Réception 24h/24": { en: "24/7 Reception", ar: "استقبال على مدار الساعة" },
      "À votre service jour et nuit": { en: "At your service day and night", ar: "في خدمتك ليلا ونهارا" },
      "Lobby Principal": { en: "Main Lobby", ar: "اللوبي الرئيسي" }
    }
    return dict[text]?.[language] || text
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {services.map((service, index) => {
          const Icon = service.icon
          return (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="group p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-glass-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-1">{localT(service.name)}</h3>
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                    {localT(service.description)}
                  </p>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-primary hover:text-primary/80 hover:bg-transparent text-sm font-medium"
                  >
                    {localT(service.action)} →
                  </Button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Contact */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-12 grid md:grid-cols-2 gap-6"
      >
        <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
            <Phone className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-serif text-lg text-primary mb-2">{localT("Conciergerie")}</h4>
          <p className="text-muted-foreground text-sm mb-3">{localT("Appelez le 0 depuis votre chambre")}</p>
          <p className="text-foreground font-semibold">+213 43 40 11 11</p>
        </div>

        <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-glass-border text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Clock className="w-7 h-7 text-primary" />
          </div>
          <h4 className="font-serif text-lg text-primary mb-2">{localT("Réception 24h/24")}</h4>
          <p className="text-muted-foreground text-sm mb-3">{localT("À votre service jour et nuit")}</p>
          <p className="text-foreground font-semibold">{localT("Lobby Principal")}</p>
        </div>
      </motion.div>
    </div>
  )
}
