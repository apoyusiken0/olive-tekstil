"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
              {t.about.subtitle}
            </p>
            <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight">
              {t.about.title1}
              <br />
              <span className="font-serif italic">{t.about.title2}</span>
            </h2>
            <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {t.about.description}
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-foreground hover:text-accent transition-colors group"
            >
              {t.about.learnMore}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Logo */}
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden bg-primary flex flex-col items-center justify-center">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif tracking-wider text-primary-foreground">
                OLIVE
              </h2>
              <div className="w-48 md:w-56 lg:w-64 h-px bg-primary-foreground/50 my-4" />
              <p className="text-sm md:text-base tracking-[0.4em] text-primary-foreground/80">
                TEKSTİL
              </p>
              
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#3a3a3a] text-white px-6 md:px-12 py-6 md:py-8">
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center mb-4">
                  <span className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">GÜRÜN</span>
                  <span className="text-xs font-light tracking-[0.3em] text-white/60 uppercase">ÖRME</span>
                </div>
                <div className="flex items-center justify-center gap-6 md:gap-12">
                  <div className="text-center">
                    <div className="text-2xl md:text-4xl font-light">20+</div>
                    <div className="text-xs md:text-sm text-white/70 mt-1">{t.about.yearsExperience}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-4xl font-light">10+</div>
                    <div className="text-xs md:text-sm text-white/70 mt-1">{t.about.exportCountries}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-4xl font-light">500+</div>
                    <div className="text-xs md:text-sm text-white/70 mt-1">{t.about.customers}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
