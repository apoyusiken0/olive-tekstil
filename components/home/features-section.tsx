"use client"

import { Truck, Award, DollarSign, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function FeaturesSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Truck,
      title: t.features.delivery,
      description: t.features.deliveryDesc,
    },
    {
      icon: Award,
      title: t.features.quality,
      description: t.features.qualityDesc,
    },
    {
      icon: DollarSign,
      title: t.features.support,
      description: t.features.supportDesc,
    },
    {
      icon: Globe,
      title: t.features.sustainable,
      description: t.features.sustainableDesc,
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
            {t.features.subtitle}
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight">
            {t.features.title1}
            <br />
            <span className="font-serif italic">{t.features.title2}</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-6 group-hover:bg-accent/10 transition-colors">
                <feature.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
