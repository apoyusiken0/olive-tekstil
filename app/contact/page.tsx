"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin, MessageCircle, ExternalLink } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function ContactPage() {
  const { t, language } = useLanguage()
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Telsiz+Mah.+Dursun+Kılıç+Cad.+No:39-41/A+Zeytinburnu+İstanbul+34020+Türkiye"

  const workingHours = {
    tr: {
      monFri: "Pazartesi - Cuma",
      sat: "Cumartesi",
      sun: "Pazar",
      closed: "Kapalı",
      visitTitle: "Bizi Ziyaret Edin",
      viewOnMap: "Google Maps'te Görüntüle",
      openInMap: "Haritada Aç",
      workingHoursTitle: "Çalışma Saatleri",
      visitOffice: "Ofisimizi Ziyaret Edin",
      visitDesc: "Zeytinburnu, İstanbul'daki ofisimizi ziyaret etmek için randevu alabilirsiniz.",
      getDirections: "Google Maps'te Yol Tarifi Al",
      whatsappDesc: "WhatsApp üzerinden hızlı yanıt",
      whatsappBtn: "WhatsApp ile Yazın",
    },
    en: {
      monFri: "Monday - Friday",
      sat: "Saturday",
      sun: "Sunday",
      closed: "Closed",
      visitTitle: "Visit Us",
      viewOnMap: "View on Google Maps",
      openInMap: "Open in Map",
      workingHoursTitle: "Working Hours",
      visitOffice: "Visit Our Office",
      visitDesc: "You can make an appointment to visit our office in Zeytinburnu, Istanbul.",
      getDirections: "Get Directions on Google Maps",
      whatsappDesc: "Quick response via WhatsApp",
      whatsappBtn: "Message on WhatsApp",
    },
    ru: {
      monFri: "Понедельник - Пятница",
      sat: "Суббота",
      sun: "Воскресенье",
      closed: "Закрыто",
      visitTitle: "Посетите нас",
      viewOnMap: "Посмотреть на Google Maps",
      openInMap: "Открыть на карте",
      workingHoursTitle: "Часы работы",
      visitOffice: "Посетите наш офис",
      visitDesc: "Вы можете записаться на прием для посещения нашего офиса в Зейтинбурну, Стамбул.",
      getDirections: "Проложить маршрут в Google Maps",
      whatsappDesc: "Быстрый ответ через WhatsApp",
      whatsappBtn: "Написать в WhatsApp",
    },
  }

  const wh = workingHours[language]

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
                {t.contactPage.heroSubtitle}
              </p>
              <h1 className="text-4xl md:text-5xl font-light text-primary-foreground leading-tight">
                {t.contactPage.heroTitle1}
                <br />
                <span className="font-serif italic">{t.contactPage.heroTitle2}</span>
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/70 max-w-xl">
                {t.cta.description}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Google Maps Link */}
              <div>
                <h2 className="text-2xl font-light text-foreground mb-8">
                  <span className="font-serif italic">{wh.visitTitle}</span>
                </h2>
                
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="relative aspect-[4/3] bg-secondary overflow-hidden mb-6">
                    <div className="absolute inset-0 flex items-center justify-center bg-secondary group-hover:bg-secondary/80 transition-colors">
                      <div className="text-center">
                        <MapPin className="h-16 w-16 text-accent mx-auto mb-4" />
                        <p className="text-foreground font-medium text-lg mb-2">
                          {wh.viewOnMap}
                        </p>
                        <p className="text-muted-foreground text-sm max-w-xs mx-auto leading-relaxed">
                          Telsiz Mah. Dursun Kılıç Cad.<br />
                          No:39-41/A, Zeytinburnu<br />
                          İstanbul 34020, Türkiye
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 text-accent text-sm font-medium group-hover:underline">
                          <ExternalLink className="h-4 w-4" />
                          {wh.openInMap}
                        </div>
                      </div>
                    </div>
                  </div>
                </a>

                {/* Business Hours */}
                <div className="p-6 bg-secondary">
                  <h3 className="font-medium text-foreground mb-4">{wh.workingHoursTitle}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>{wh.monFri}</span>
                      <span className="text-foreground">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{wh.sat}</span>
                      <span className="text-foreground">09:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{wh.sun}</span>
                      <span className="text-foreground">{wh.closed}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-light text-foreground mb-8">
                  <span className="font-serif italic">{t.contactPage.infoTitle}</span>
                </h2>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{t.contactPage.address}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Telsiz Mah. Dursun Kılıç Cad.<br />
                        No:39-41/A, Zeytinburnu<br />
                        İstanbul 34020, Türkiye
                      </p>
                      <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent text-sm mt-2 hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {wh.viewOnMap}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{t.contactPage.phone}</h3>
                      <p className="text-muted-foreground text-sm">
                        <a href="tel:+905350277832" className="hover:text-accent transition-colors">
                          +90 535 027 78 32
                        </a>
                      </p>
                      <p className="text-muted-foreground text-sm">
                        <a href="tel:+905330594591" className="hover:text-accent transition-colors">
                          +90 533 059 45 91
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{t.contactPage.email}</h3>
                      <p className="text-muted-foreground text-sm">
                        <a href="mailto:olivetekstil@gmail.com" className="hover:text-accent transition-colors">
                          olivetekstil@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                      <MessageCircle className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">WhatsApp</h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        {wh.whatsappDesc}
                      </p>
                      <a
                        href="https://wa.me/905350277832"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {wh.whatsappBtn}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Large Map Link Section */}
        <section className="py-16 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-light text-foreground mb-4">
              <span className="font-serif italic">{wh.visitOffice}</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              {wh.visitDesc}
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              <MapPin className="h-5 w-5" />
              {wh.getDirections}
              <ExternalLink className="h-4 w-4 ml-1" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
