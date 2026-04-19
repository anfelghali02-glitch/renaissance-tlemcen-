"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Star, ThumbsUp, Quote } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const existingReviews = [
  {
    name: "Ahmed B.",
    rating: 5,
    date: "Mars 2026",
    comment: "Un séjour exceptionnel ! Le personnel est aux petits soins et la vue depuis notre suite était à couper le souffle. Le spa est un véritable havre de paix.",
    helpful: 24,
  },
  {
    name: "Marie L.",
    rating: 5,
    date: "Février 2026",
    comment: "Le restaurant Arabesque propose une cuisine algérienne authentique et raffinée. Le service en chambre est impeccable. Je recommande vivement !",
    helpful: 18,
  },
  {
    name: "Karim M.",
    rating: 4,
    date: "Janvier 2026",
    comment: "Très bel hôtel avec un emplacement idéal pour découvrir Tlemcen. Les excursions organisées par l&apos;hôtel sont très bien préparées.",
    helpful: 12,
  },
]

export function ReviewsContent() {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const { language } = useLanguage()

  const localT = (text: string) => {
    if (language === "fr") return text
    const dict: Record<string, Record<string, string>> = {
      // Reviews Content
      "Un séjour exceptionnel ! Le personnel est aux petits soins et la vue depuis notre suite était à couper le souffle. Le spa est un véritable havre de paix.": {
        en: "An exceptional stay! The staff is very attentive and the view from our suite was breathtaking. The spa is a true haven of peace.",
        ar: "إقامة استثنائية! الموظفون يقظون للغاية والمنظر من جناحنا كان خلابًا. المنتجع الصحي هو ملاذ حقيقي للسلام."
      },
      "Le restaurant Arabesque propose une cuisine algérienne authentique et raffinée. Le service en chambre est impeccable. Je recommande vivement !": {
        en: "The Arabesque restaurant offers authentic and refined Algerian cuisine. The room service is impeccable. Highly recommended!",
        ar: "يقدم مطعم أرابيسك مأكولات جزائرية أصيلة وراقية. خدمة الغرف لا تشوبها شائبة. أوصي به بشدة!"
      },
      "Très bel hôtel avec un emplacement idéal pour découvrir Tlemcen. Les excursions organisées par l'hôtel sont très bien préparées.": {
        en: "Very beautiful hotel with an ideal location to discover Tlemcen. The excursions organized by the hotel are very well prepared.",
        ar: "فندق جميل جداً بموقع مثالي لاكتشاف تلمسان. الرحلات التي ينظمها الفندق معدة بشكل جيد للغاية."
      },
      
      // Dates
      "Mars 2026": { en: "March 2026", ar: "مارس 2026" },
      "Février 2026": { en: "February 2026", ar: "فبراير 2026" },
      "Janvier 2026": { en: "January 2026", ar: "يناير 2026" },
      
      // UI Elements
      "Basé sur 342 avis vérifiés": { en: "Based on 342 verified reviews", ar: "بناءً على 342 تقييم موثق" },
      "Partagez Votre Expérience": { en: "Share Your Experience", ar: "شارك تجربتك" },
      "Votre note": { en: "Your Rating", ar: "تقييمك" },
      "Nom": { en: "Name", ar: "الاسم" },
      "Votre nom": { en: "Your name", ar: "اسمك" },
      "Votre avis": { en: "Your Review", ar: "مراجعتك" },
      "Racontez-nous votre séjour...": { en: "Tell us about your stay...", ar: "أخبرنا عن إقامتك..." },
      "Publier mon Avis": { en: "Publish My Review", ar: "نشر مراجعتي" },
      "Avis Récents": { en: "Recent Reviews", ar: "التعليقات الأخيرة" },
      "Utile": { en: "Helpful", ar: "مفيد" }
    }
    return dict[text]?.[language] || text
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Overall Rating */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-4">
          <Star className="w-6 h-6 text-primary fill-primary" />
          <span className="text-3xl font-bold text-primary">4.8</span>
          <span className="text-muted-foreground">/5</span>
        </div>
        <p className="text-muted-foreground">{localT("Basé sur 342 avis vérifiés")}</p>
      </motion.div>

      {/* Review Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-8 rounded-3xl bg-card/30 backdrop-blur-xl border border-glass-border mb-12"
      >
        <h3 className="font-serif text-xl text-primary mb-6">{localT("Partagez Votre Expérience")}</h3>

        <form className="space-y-6">
          {/* Star Rating */}
          <div>
            <label className="text-sm text-muted-foreground mb-3 block">{localT("Votre note")}</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoveredRating || rating)
                        ? "text-primary fill-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{localT("Nom")}</label>
              <Input 
                placeholder={localT("Votre nom")}
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">Email</label>
              <Input 
                type="email"
                placeholder="votre@email.com"
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">{localT("Votre avis")}</label>
            <textarea 
              rows={4}
              placeholder={localT("Racontez-nous votre séjour...")}
              className="w-full bg-muted/30 border border-glass-border focus:border-primary rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <Button 
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-background font-medium rounded-xl h-12"
          >
            {localT("Publier mon Avis")}
          </Button>
        </form>
      </motion.div>

      {/* Existing Reviews */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-serif text-xl text-primary mb-6">{localT("Avis Récents")}</h3>
        <div className="space-y-4">
          {existingReviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-glass-border"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground">{review.name}</span>
                    <span className="text-xs text-muted-foreground">• {localT(review.date)}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? "text-primary fill-primary" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <Quote className="w-8 h-8 text-primary/20" />
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {localT(review.comment)}
              </p>

              <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span>{localT("Utile")} ({review.helpful})</span>
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
