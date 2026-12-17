"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const products = [
  {
    id: 1,
    name: "Cupralı Double Face",
    category: "Double Face",
    gsm: "230-280",
    material: "Polyester-Viskon",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-olive.png",
  },
  {
    id: 3,
    name: "Dalgıç",
    category: "Dalgıç",
    gsm: "240-280",
    material: "Polyester",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-beige.png",
  },
  {
    id: 4,
    name: "Cupralı Dalgıç",
    category: "Dalgıç",
    gsm: "240-280",
    material: "Polyester",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-black.png",
  },
  {
    id: 5,
    name: "Penye Ribana",
    category: "Ribana",
    gsm: "180-200",
    material: "Penye",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-brown.png",
  },
  {
    id: 7,
    name: "Buzzy Ribana",
    category: "Ribana",
    gsm: "180-200",
    material: "Viskon",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-olive.png",
  },
  {
    id: 8,
    name: "Fitilli Kaşkorse",
    category: "İnterlok",
    gsm: "250-260",
    material: "Polyester",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-navy.png",
  },
  {
    id: 9,
    name: "Çelikli İnterlok",
    category: "İnterlok",
    gsm: "280-300",
    material: "Polyester",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-black.png",
  },
  {
    id: 10,
    name: "Raşel Grubu",
    category: "Raşel",
    gsm: "180-200",
    material: "Polyester",
    usage: { tr: "Spor, Günlük, Dış Giyim", en: "Sports, Casual, Outerwear", ru: "Спорт, Повседневная, Верхняя одежда" },
    image: "/images/fabric-navy.png",
  },
]

const categoriesData = {
  tr: ["Tümü", "Double Face", "Dalgıç", "Ribana", "İnterlok", "Raşel"],
  en: ["All", "Double Face", "Dalgıç", "Ribana", "İnterlok", "Raşel"],
  ru: ["Все", "Double Face", "Dalgıç", "Ribana", "İnterlok", "Raşel"],
}

export default function ProductsPage() {
  const { t, language } = useLanguage()
  const [activeCategory, setActiveCategory] = useState(0)
  
  const categories = categoriesData[language]
  const allLabel = categories[0]

  const filteredProducts = activeCategory === 0
    ? products 
    : products.filter(p => p.category === categoriesData.tr[activeCategory])

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
                {t.productsPage.heroSubtitle}
              </p>
              <h1 className="text-4xl md:text-5xl font-light text-primary-foreground leading-tight">
                {t.productsPage.heroTitle1}
                <br />
                <span className="font-serif italic">{t.productsPage.heroTitle2}</span>
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/70 max-w-xl">
                {t.productsPage.heroDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(index)}
                  className={`px-6 py-2 text-sm font-medium transition-colors ${
                    activeCategory === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-card border border-border overflow-hidden hover:border-accent/50 transition-colors"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-foreground mb-3">
                      {product.name}
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      {product.gsm && (
                        <div className="flex justify-between">
                          <span>{t.productsPage.gsm}:</span>
                          <span className="text-foreground">{product.gsm}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>{t.productsPage.material}:</span>
                        <span className="text-foreground text-right">{product.material}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>{t.productsPage.usage}:</span>
                        <span className="text-foreground text-right">{product.usage[language]}</span>
                      </div>
                    </div>
                    <Button
                      asChild
                      variant="outline"
                      className="w-full mt-6 border-border hover:bg-accent hover:text-accent-foreground hover:border-accent"
                    >
                      <Link href="/contact">
                        {t.nav.getQuote}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight mb-6">
              {t.cta.title1}
              <br />
              <span className="font-serif italic">{t.cta.title2}</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10">
              {t.cta.description}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <Link href="/contact">
                {t.cta.contact}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
