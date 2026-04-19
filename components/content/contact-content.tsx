"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function ContactContent() {
  const { t } = useLanguage()

  const contactInfo = [
    {
      icon: Phone,
      label: t("phone"),
      value: "+213 43 40 11 11",
      subtext: t("reception_24_24") || "Réception 24h/24",
    },
    {
      icon: Mail,
      label: t("email"),
      value: "reservation@renaissancestlemcen.com",
      subtext: t("response_2h"),
    },
    {
      icon: MapPin,
      label: t("address"),
      value: "Plateau Lalla Setti Tlemcen Les Cericiers",
      subtext: "Tlemcen 13000, Algérie",
    },
    {
      icon: Clock,
      label: t("hours"),
      value: "24h/24, 7j/7",
      subtext: t("at_service"),
    },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Contact Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        {contactInfo.map((info) => {
          const Icon = info.icon
          return (
            <div
              key={info.label}
              className="p-5 rounded-2xl bg-card/30 backdrop-blur-xl border border-glass-border text-center hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-wider mb-2">{info.label}</p>
              <a 
                href={info.label === "Email" || info.label.toLowerCase() === "البريد الإلكتروني" ? `mailto:${info.value}` : info.label.includes("hone") || info.label === "Téléphone" || info.label === "هاتف" ? `tel:${info.value.replace(/\s+/g, '')}` : "#"}
                className="font-medium text-foreground text-sm md:text-base mb-2 break-all whitespace-normal overflow-wrap-anywhere hover:text-primary transition-colors block"
              >
                {info.value}
              </a>
              <p className="text-[10px] md:text-xs text-muted-foreground leading-tight">{info.subtext}</p>
            </div>
          )
        })}
      </motion.div>

      {/* Contact Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-8 rounded-3xl bg-card/30 backdrop-blur-xl border border-glass-border"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-primary">{t("send_message")}</h3>
            <p className="text-sm text-muted-foreground">{t("team_response")}</p>
          </div>
        </div>

        <form 
          action="mailto:reservation@renaissancestlemcen.com" 
          method="post" 
          encType="text/plain" 
          className="space-y-4"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("full_name")}</label>
              <Input
                name="Nom_complet"
                placeholder={t("your_name")}
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("room_number")}</label>
              <Input
                name="Numero_de_chambre"
                placeholder={t("ex_room")}
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("email")}</label>
              <Input
                name="Email"
                type="email"
                placeholder={t("your_email")}
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">{t("telephone")}</label>
              <Input
                name="Telephone"
                type="tel"
                placeholder="+213..."
                className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">{t("subject")}</label>
            <Input
              name="Objet"
              placeholder={t("how_can_help")}
              className="bg-muted/30 border-glass-border focus:border-primary rounded-xl h-12"
            />
          </div>

          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">{t("message")}</label>
            <textarea
              name="Message"
              rows={4}
              placeholder={t("describe_request")}
              className="w-full bg-muted/30 border border-glass-border focus:border-primary rounded-xl p-4 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-background font-medium rounded-xl h-12"
          >
            {t("send_the_message")}
          </Button>
        </form>
      </motion.div>

      {/* Emergency Contact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-8 p-6 rounded-2xl bg-destructive/10 border border-destructive/20 text-center"
      >
        <p className="text-sm text-foreground mb-2">
          <strong>{t("emergency")}</strong> {t("emergency_info")} <span className="text-primary font-semibold">0</span> {t("from_your_room")}
        </p>
        <p className="text-xs text-muted-foreground">
          {t("medical_security")}
        </p>
      </motion.div>
    </div>
  )
}
