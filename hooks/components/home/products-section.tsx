"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const categories = [
  {
    title: "Dalgıç",
    titleEn: "Diver Fabric",
    titleRu: "Дайвер ткань",
    description: "Yüksek kaliteli dalgıç kumaşlar",
    descriptionEn: "High quality diver fabrics",
    descriptionRu: "Высококачественные ткани дайвер",
    image: "/images/fabric-beige.png",
    href: "/products?category=dalgic",
  },
  {
    title: "Buzzy Ribana",
    titleEn: "Buzzy Rib",
    titleRu: "Бузи рибана",
    description: "Özel dokulu buzzy ribana kumaşlar",
    descriptionEn: "Special textured buzzy rib fabrics",
    descriptionRu: "Ткани бузи рибана с особой текстурой",
    image: "/images/fabric-olive.png",
    href: "/products?category=buzzy-ribana",
  },
  {
    title: "Fitilli Kaşkorse",
    titleEn: "Ribbed Cuffing",
    titleRu: "Ребристый кашкорсе",
    description: "Fitilli desenli kaşkorse kumaşlar",
    descriptionEn: "Ribbed pattern cuffing fabrics",
    descriptionRu: "Ребристые ткани кашкорсе",
    image: "/images/fabric-navy.png",
    href: "/products?category=fitilli-kaskorse",
  },
  {
    title: "Çelikli İnterlok",
    titleEn: "Steel Interlock",
    titleRu: "Стальной интерлок",
    description: "Dayanıklı çelikli interlok kumaşlar",
    descriptionEn: "Durable steel interlock fabrics",
    descriptionRu: "Прочные стальные интерлок ткани",
    image: "/images/fabric-black.png",
    href: "/products?category=celikli-interlok",
  },
]

export function ProductsSection() {
  const { t, language } = useLanguage()

  const getTitle = (cat: typeof categories[0]) => {
    if (language === "en") return cat.titleEn
    if (language === "ru") return cat.titleRu
    return cat.title
  }

  const getDescription = (cat: typeof categories[0]) => {
    if (language === "en") return cat.descriptionEn
    if (language === "ru") return cat.descriptionRu
    return cat.description
  }

  const viewText = language === "en" ? "View" : language === "ru" ? "Смотреть" : "İncele"

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
            {t.products.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight">
            {t.products.title1}
            <br />
            <span className="font-serif italic">{t.products.title2}</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative aspect-[3/4] overflow-hidden bg-card"
            >
              <Image
                src={category.image}
                alt={getTitle(category)}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-lg font-medium text-primary-foreground mb-1">
                  {getTitle(category)}
                </h3>
                <p className="text-sm text-primary-foreground/70 mb-3">
                  {getDescription(category)}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-accent group-hover:text-accent/80 transition-colors">
                  {viewText}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors group"
          >
            {t.products.viewAll}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
