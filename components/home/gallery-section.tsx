"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function GallerySection() {
  const { t } = useLanguage()

  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
            {t.gallery.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight">
            {t.gallery.title1}
            <br />
            <span className="font-serif italic">{t.gallery.title2}</span>
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative aspect-[16/9] overflow-hidden">
            <Image
              src="/images/fabric-rolls-warehouse.jpg"
              alt="Kumaş ruloları deposu"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="relative aspect-[16/9] md:aspect-auto overflow-hidden">
            <Image
              src="/images/yarn-factory.jpg"
              alt="İplik fabrikası"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500 brightness-[0.92] saturate-[0.9]"
            />
          </div>
          <div className="relative aspect-[16/9] md:aspect-auto overflow-hidden">
            <Image
              src="/images/gurun-orme-exterior.png"
              alt="Gürün Örme fabrika binası"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="md:col-span-2 relative aspect-[16/9] overflow-hidden">
            <Image
              src="/images/circular-knitting-machine.jpg"
              alt="Yuvarlak örme makinesi"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
