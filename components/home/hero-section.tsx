"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-fabric.jpg"
          alt="Premium kumaş topları"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {t.hero.subtitle}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-primary-foreground leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            {t.hero.title1}
            <br />
            <span className="font-serif italic">{t.hero.supplier}</span>
          </h1>
          <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            {t.hero.description}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
            >
              <Link href="/products">
                {t.hero.viewProducts}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8"
            >
              <Link href="/contact">{t.hero.contactUs}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
