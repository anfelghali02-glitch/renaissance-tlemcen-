"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Wifi, Tv, Coffee, Bath, Maximize, Users, Bed, Mountain, Building, Crown, Wind } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const roomCategories = [
  {
    id: "luxe",
    label: "Chambres de Luxe",
    rooms: [
      { code: "DNKM", name: "Chambre de Luxe", bed: "King Bed (Single/Double)", view: "Mountain View", viewIcon: Mountain, desc: "Chambre de luxe non-fumeur spacieuse avec un lit King size et une vue apaisante sur les montagnes environnantes.", size: "45m²", guests: "2", image: "/rooms/Luxe King.png" },
      { code: "DNDM", name: "Chambre de Luxe", bed: "Double Bed", view: "Mountain View", viewIcon: Mountain, desc: "Confort absolu avec lits doubles, surplombant les paysages montagneux. Un espace majestueux en zone non-fumeur.", size: "45m²", guests: "4", image: "/rooms/Luxe double.png" },
      { code: "DNKC", name: "Chambre de Luxe", bed: "King Bed", view: "City View", viewIcon: Building, desc: "Design raffiné non-fumeur avec lit King size et vue imprenable sur l'effervescence de la ville de Tlemcen.", size: "45m²", guests: "2", image: "/rooms/Luxe king 2.png" },
      { code: "DNDC", name: "Chambre de Luxe", bed: "Double Bed", view: "City View", viewIcon: Building, desc: "Espace généreux non-fumeur équipé de deux lits confortables, surplombant les sublimes lumières de la ville.", size: "45m²", guests: "4", image: "/rooms/Guestroom_Double_Double_0003.jpg" }
    ]
  },
  {
    id: "superieure",
    label: "Chambres Supérieures",
    rooms: [
      { code: "SNKM", name: "Chambre Supérieure", bed: "King Bed", view: "Mountain View", viewIcon: Mountain, desc: "Surclassement en espace et confort. Chambre non-fumeur avec lit King et vue majestueuse sur les reliefs.", size: "55m²", guests: "2", image: "/rooms/King.jpg" },
      { code: "SNKC", name: "Chambre Supérieure", bed: "King Bed", view: "City View", viewIcon: Building, desc: "Un havre de paix supérieur et spacieux, avec lit King size, situé au cœur du ciel urbain de Tlemcen.", size: "55m²", guests: "2", image: "/rooms/Details_Guestroom_0031.jpg" },
      { code: "SNDM", name: "Chambre Supérieure", bed: "Double Bed", view: "Mountain View", viewIcon: Mountain, desc: "Hébergement supérieur non-fumeur idéal pour les familles ou amis face à la beauté des montagnes.", size: "55m²", guests: "4", image: "/rooms/Guestroom_Double_Double_0003.jpg" },
      { code: "SNDC", name: "Chambre Supérieure", bed: "Double Bed", view: "City View", viewIcon: Building, desc: "Profitez du summum du confort supérieur et du magnifique horizon urbain depuis votre chambre sophistiquée.", size: "55m²", guests: "4", image: "/rooms/Luxe double.png" }
    ]
  },
  {
    id: "suites",
    label: "Suites de Prestige",
    rooms: [
      { code: "DINC", name: "Suite Diplomatique", bed: "Master Bed", view: "Panoramic View", viewIcon: Wind, desc: "Suite d'exception spacieuse incluant un somptueux mini-salon. Idéale pour les familles (capacité: parents + 2 enfants de -9 ans).", size: "90m²", guests: "4", image: "/rooms/Suite_Diplomatique.jpg" },
      { code: "ANKC", name: "Suite Ambassadeur", bed: "King Bed", view: "Premium View", viewIcon: Maximize, desc: "Espace opulent doté de salons privés luxueux, d'un espace de travail élégant et de finitions haut de gamme exceptionnelles.", size: "120m²", guests: "2", image: "/rooms/Suite_Ambassador_Bed_9697.jpg" },
      { code: "PNKC", name: "Suite Présidentielle", bed: "King Bed", view: "Premium View", viewIcon: Maximize, desc: "Résidence présidentielle somptueuse avec mini-salon privé, service sur-mesure et vastes espaces de vie pour recevoir.", size: "180m²", guests: "2", image: "/rooms/Suite_Presidentielle.jpg" },
      { code: "RNKC", name: "Suite Royale", bed: "King Bed", view: "Panoramic View", viewIcon: Crown, desc: "Le sommet du luxe absolu de l'hôtel. Espace grandiose avec mini-salons d'apparat, vues majestueuses et design royal exclusif.", size: "250m²", guests: "4", image: "/rooms/Suite_Royal_Bedroom_8956.jpg" }
    ]
  },
  {
    id: "communicantes",
    label: "Chambres Communicantes",
    rooms: [
      { code: "DNKM + DNDM", name: "Communicante Luxe Montagne", bed: "King + Double Beds", view: "Mountain View", viewIcon: Mountain, desc: "L'union parfaite de deux magnifiques chambres de luxe communicantes pour les grandes familles, orientées face à la montagne.", size: "90m²", guests: "6", image: "/rooms/Luxe King.png" },
      { code: "DNKC + DNDC", name: "Communicante Luxe Ville", bed: "King + Double Beds", view: "City View", viewIcon: Building, desc: "Deux de nos meilleures chambres de luxe interconnectées offrant intimité et vaste panorama sur l'horizon de Tlemcen.", size: "90m²", guests: "6", image: "/rooms/Luxe double.png" },
      { code: "SNKM + DNDM", name: "Communicante Mixte Montagne", bed: "King + Double Beds", view: "Mountain View", viewIcon: Mountain, desc: "Le parfait alliage combinant la grandeur d'une Chambre Supérieure et l'élégance d'une Chambre Luxe, vues collines.", size: "100m²", guests: "6", image: "/rooms/King.jpg" },
      { code: "SNDC + DNKC", name: "Communicante Mixte Ville", bed: "Double + King Beds", view: "City View", viewIcon: Building, desc: "Espace urbain luxueux maximal réunissant tout le confort de la classe Supérieure et la prestation de la classe Luxe.", size: "100m²", guests: "6", image: "/rooms/Guestroom_Double_Double_0003.jpg" }
    ]
  }
]

export function RoomsContent() {
  const [activeCategory, setActiveCategory] = useState("luxe")
  const { language, t } = useLanguage()

  // Local helper dictionary to avoid overcrowding the global language context
  const localT = (text: string) => {
    if (language === "fr") return text
    const dict: Record<string, Record<string, string>> = {
      // Categories
      "Chambres de Luxe": { en: "Luxury Rooms", ar: "غرف فاخرة" },
      "Chambres Supérieures": { en: "Superior Rooms", ar: "غرف سوبيريور" },
      "Suites de Prestige": { en: "Prestige Suites", ar: "أجنحة بريستيج" },
      "Chambres Communicantes": { en: "Connecting Rooms", ar: "غرف متصلة" },
      
      // Names
      "Chambre de Luxe": { en: "Luxury Room", ar: "غرفة فاخرة" },
      "Chambre Supérieure": { en: "Superior Room", ar: "غرفة سوبيريور" },
      "Suite Diplomatique": { en: "Diplomatic Suite", ar: "جناح دبلوماسي" },
      "Suite Ambassadeur": { en: "Ambassador Suite", ar: "جناح السفير" },
      "Suite Présidentielle": { en: "Presidential Suite", ar: "جناح رئاسي" },
      "Suite Royale": { en: "Royal Suite", ar: "جناح ملكي" },
      "Communicante Luxe Montagne": { en: "Connecting Luxury Mountain", ar: "غرف فاخرة متصلة - جبل" },
      "Communicante Luxe Ville": { en: "Connecting Luxury City", ar: "غرف فاخرة متصلة - مدينة" },
      "Communicante Mixte Montagne": { en: "Connecting Mixed Mountain", ar: "غرف متصلة مختلطة - جبل" },
      "Communicante Mixte Ville": { en: "Connecting Mixed City", ar: "غرف متصلة مختلطة - مدينة" },
      
      // Bed and View
      "King Bed": { en: "King Bed", ar: "سرير كينج" },
      "Double Bed": { en: "Double Bed", ar: "سرير مزدوج" },
      "King Bed (Single/Double)": { en: "King Bed (Single/Double)", ar: "سرير كينج (مفرد/مزدوج)" },
      "Master Bed": { en: "Master Bed", ar: "سرير رئيسي" },
      "King + Double Beds": { en: "King + Double Beds", ar: "سرير كينج + مزدوج" },
      "Double + King Beds": { en: "Double + King Beds", ar: "مزدوج + سرير كينج" },
      
      "Mountain View": { en: "Mountain View", ar: "إطلالة على الجبل" },
      "City View": { en: "City View", ar: "إطلالة على المدينة" },
      "Panoramic View": { en: "Panoramic View", ar: "إطلالة بانورامية" },
      "Premium View": { en: "Premium View", ar: "إطلالة بريميوم" },
      
      // Detailed Descriptions
      "Chambre de luxe non-fumeur spacieuse avec un lit King size et une vue apaisante sur les montagnes environnantes.": {
        en: "Spacious non-smoking luxury room with a King size bed and a soothing view of the surrounding mountains.",
        ar: "غرفة فاخرة فسيحة لغير المدخنين مع سرير كينج وإطلالة مريحة على الجبال المحيطة."
      },
      "Confort absolu avec lits doubles, surplombant les paysages montagneux. Un espace majestueux en zone non-fumeur.": {
        en: "Absolute comfort with double beds, overlooking the mountainous landscapes. A majestic space in a non-smoking area.",
        ar: "راحة مطلقة مع سريرين مزدوجين تطل على المناظر الجبلية. مساحة مهيبة في منطقة لغير المدخنين."
      },
      "Design raffiné non-fumeur avec lit King size et vue imprenable sur l'effervescence de la ville de Tlemcen.": {
        en: "Refined non-smoking design with King size bed and breathtaking view of the bustling city of Tlemcen.",
        ar: "تصميم راقٍ لغير المدخنين مع سرير كينج وإطلالة خلابة على مدينة تلمسان الصاخبة."
      },
      "Espace généreux non-fumeur équipé de deux lits confortables, surplombant les sublimes lumières de la ville.": {
        en: "Generous non-smoking space equipped with two comfortable beds, overlooking the sublime city lights.",
        ar: "مساحة رحبة لغير المدخنين مجهزة بسريرين مريحين، تطل على أضواء المدينة الرائعة."
      },
      "Surclassement en espace et confort. Chambre non-fumeur avec lit King et vue majestueuse sur les reliefs.": {
        en: "Upgrade in space and comfort. Non-smoking room with King bed and majestic view of the reliefs.",
        ar: "ترقية في المساحة والراحة. غرفة لغير المدخنين مع سرير كينج وإطلالة مهيبة على التضاريس."
      },
      "Un havre de paix supérieur et spacieux, avec lit King size, situé au cœur du ciel urbain de Tlemcen.": {
        en: "A superior and spacious haven of peace, with King size bed, located in the heart of Tlemcen's urban sky.",
        ar: "ملاذ سوبيريور واسع وهادئ، مع سرير كينج، يقع في قلب سماء تلمسان الحضرية."
      },
      "Hébergement supérieur non-fumeur idéal pour les familles ou amis face à la beauté des montagnes.": {
        en: "Superior non-smoking accommodation ideal for families or friends facing the beauty of the mountains.",
        ar: "إقامة سوبيريور لغير المدخنين مثالية للعائلات أو الأصدقاء في مواجهة جمال الجبال."
      },
      "Profitez du summum du confort supérieur et du magnifique horizon urbain depuis votre chambre sophistiquée.": {
        en: "Enjoy the pinnacle of superior comfort and the beautiful urban skyline from your sophisticated room.",
        ar: "استمتع بقمة الراحة الممتازة وأفق المدينة الجميل من غرفتك المتطورة."
      },
      "Suite d'exception spacieuse incluant un somptueux mini-salon. Idéale pour les familles (capacité: parents + 2 enfants de -9 ans).": {
        en: "Exceptionally spacious suite including a sumptuous mini-lounge. Ideal for families (capacity: parents + 2 children under 9).",
        ar: "جناح استثنائي وواسع يتضمن صالة صغيرة فاخرة. مثالي للعائلات (السعة: الوالدين + طفلين دون سن التاسعة)."
      },
      "Espace opulent doté de salons privés luxueux, d'un espace de travail élégant et de finitions haut de gamme exceptionnelles.": {
        en: "Opulent space featuring luxurious private lounges, an elegant workspace, and exceptional high-end finishes.",
        ar: "مساحة فخمة تتميز بصالات خاصة فاخرة ومساحة عمل أنيقة وتشطيبات راقية استثنائية."
      },
      "Résidence présidentielle somptueuse avec mini-salon privé, service sur-mesure et vastes espaces de vie pour recevoir.": {
        en: "Sumptuous presidential residence with private mini-lounge, tailor-made service, and vast living spaces for entertaining.",
        ar: "إقامة رئاسية فاخرة مع صالة صغيرة خاصة وخدمة مصممة خصيصًا ومساحات معيشة واسعة للاستقبال."
      },
      "Le sommet du luxe absolu de l'hôtel. Espace grandiose avec mini-salons d'apparat, vues majestueuses et design royal exclusif.": {
        en: "The pinnacle of absolute luxury in the hotel. Grandiose space with ceremonial mini-lounges, majestic views, and exclusive royal design.",
        ar: "قمة الفخامة المطلقة في الفندق. مساحة فخمة مع صالات صغيرة للاحتفالات ومناظر مهيبة وتصميم ملكي حصري."
      },
      "L'union parfaite de deux magnifiques chambres de luxe communicantes pour les grandes familles, orientées face à la montagne.": {
        en: "The perfect union of two magnificent connecting luxury rooms for large families, facing the mountain.",
        ar: "الاتحاد المثالي لغرفتين فاخرتين متصلتين للعائلات الكبيرة، مواجهة للجبل."
      },
      "Deux de nos meilleures chambres de luxe interconnectées offrant intimité et vaste panorama sur l'horizon de Tlemcen.": {
        en: "Two of our best interconnected luxury rooms offering privacy and a vast panorama over Tlemcen's horizon.",
        ar: "اثنتان من أفضل غرفنا الفاخرة المتصلة التي توفر الخصوصية وإطلالة بانورامية واسعة على أفق تلمسان."
      },
      "Le parfait alliage combinant la grandeur d'une Chambre Supérieure et l'élégance d'une Chambre Luxe, vues collines.": {
        en: "The perfect blend combining the grandeur of a Superior Room and the elegance of a Luxury Room, hill views.",
        ar: "المزيج المثالي الذي يجمع بين عظمة الغرفة السوبيريور وأناقة الغرفة الفاخرة وإطلالات التلال."
      },
      "Espace urbain luxueux maximal réunissant tout le confort de la classe Supérieure et la prestation de la classe Luxe.": {
        en: "Maximum luxurious urban space combining all the comfort of the Superior class and the service of the Luxury class.",
        ar: "مساحة حضرية فاخرة قصوى تجمع بين كل وسائل الراحة للطبقة السوبيريور وخدمة الطبقة الفاخرة."
      }
    }
    return dict[text]?.[language] || text
  }

  const currentCategory = roomCategories.find(c => c.id === activeCategory)

  // Layout Fixes added classes like 'flex-col sm:flex-row' for better mobile layout on tabs
  return (
    <div className="max-w-7xl mx-auto space-y-12">

      {/* Cinematic Navigation Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 lg:gap-6 bg-card/20 backdrop-blur-md p-2 rounded-[2.5rem] border border-glass-border shadow-inner">
        {roomCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`relative px-4 py-2 md:px-6 md:py-3 rounded-full text-xs sm:text-sm md:text-base font-medium transition-all duration-300 ease-out flex items-center gap-2 ${activeCategory === cat.id
                ? "text-background bg-primary shadow-lg scale-105"
                : "text-foreground/70 hover:text-primary hover:bg-primary/5"
              }`}
          >
            {localT(cat.label)}
          </button>

        ))}
      </div>

      {/* Room Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-8 lg:gap-10"
        >
          {currentCategory?.rooms.map((room, index) => {
            const ViewIcon = room.viewIcon
            return (
              <motion.div
                key={room.code}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden rounded-[2rem] bg-card/40 backdrop-blur-xl border border-glass-border/50 hover:border-primary/40 transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-2 flex flex-col"
              >
                {/* Code Badge */}
                <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-xs font-bold font-mono text-primary border border-primary/20 shadow-sm">
                  {room.code}
                </div>

                {/* Stunning Image Section */}
                <div className="relative h-72 overflow-hidden shrink-0">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                  {/* Floating Title over image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-serif text-3xl text-white drop-shadow-md mb-2">{localT(room.name)}</h3>
                    <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
                      <Bed className="w-4 h-4 text-primary" /> {localT(room.bed)}
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-muted-foreground/90 text-sm md:text-base leading-relaxed mb-6 font-medium">
                      {localT(room.desc)}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Key Specifications Grid */}
                    <div className="grid grid-cols-3 gap-2 py-4 border-y border-glass-border/50">
                      <div className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-background/30 hover:bg-primary/5 transition-colors">
                        <ViewIcon className="w-5 h-5 text-primary/80" />
                        <span className="text-xs font-semibold text-center leading-tight">{localT(room.view)}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-background/30 hover:bg-primary/5 transition-colors">
                        <Maximize className="w-5 h-5 text-primary/80" />
                        <span className="text-xs font-semibold text-center leading-tight">{room.size}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-1.5 p-2 rounded-xl bg-background/30 hover:bg-primary/5 transition-colors">
                        <Users className="w-5 h-5 text-primary/80" />
                        <span className="text-xs font-semibold text-center leading-tight">{room.guests} {t("guests") || "Pers."}</span>
                      </div>
                    </div>

                    {/* Standard Amenities Mini-Icons */}
                    <div className="flex items-center justify-center gap-4 text-muted-foreground/50">
                      <Wifi className="w-4 h-4 hover:text-primary transition-colors cursor-help" />
                      <div className="w-1 h-1 rounded-full bg-glass-border" />
                      <Tv className="w-4 h-4 hover:text-primary transition-colors cursor-help" />
                      <div className="w-1 h-1 rounded-full bg-glass-border" />
                      <Coffee className="w-4 h-4 hover:text-primary transition-colors cursor-help" />
                      <div className="w-1 h-1 rounded-full bg-glass-border" />
                      <Bath className="w-4 h-4 hover:text-primary transition-colors cursor-help" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
