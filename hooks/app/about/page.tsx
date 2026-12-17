"use client"

import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/home/cta-section"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
  const { t } = useLanguage()

  const stats = [
    { value: "20+", label: t.aboutPage.yearsExperience },
    { value: "10+", label: t.aboutPage.exportCountries },
    { value: "500+", label: t.aboutPage.customers },
  ]

  const values = [
    {
      title: t.aboutPage.qualityFirst,
      description: t.aboutPage.qualityFirstDesc,
    },
    {
      title: t.aboutPage.innovation,
      description: t.aboutPage.innovationDesc,
    },
    {
      title: t.aboutPage.partnership,
      description: t.aboutPage.partnershipDesc,
    },
    {
      title: t.aboutPage.sustainability,
      description: t.aboutPage.sustainabilityDesc,
    },
  ]

  const exportRegions = [
    { region: t.aboutPage.europe, countries: t.aboutPage.europeCountries },
    { region: t.aboutPage.asia, countries: t.aboutPage.asiaCountries },
    { region: t.aboutPage.africa, countries: t.aboutPage.africaCountries },
    { region: t.aboutPage.russia, countries: t.aboutPage.russiaCountries },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase mb-4">
                {t.aboutPage.heroSubtitle}
              </p>
              <h1 className="text-4xl md:text-5xl font-light text-primary-foreground leading-tight">
                {t.aboutPage.heroTitle1}
                <br />
                <span className="font-serif italic">{t.aboutPage.heroTitle2}</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src="/images/olive-storefront.png"
                    alt="Olive Tekstil mağaza cephesi"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight mb-8">
                  {t.aboutPage.storyTitle1}
                  <span className="font-serif italic"> {t.aboutPage.storyTitle2}</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t.aboutPage.storyP1}</p>
                  <p>{t.aboutPage.storyP2}</p>
                  <p>{t.aboutPage.storyP3}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-light text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-2xl font-light text-foreground mb-6">
                  <span className="font-serif italic">{t.aboutPage.missionTitle}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t.aboutPage.missionDesc}
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-light text-foreground mb-6">
                  <span className="font-serif italic">{t.aboutPage.visionTitle}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t.aboutPage.visionDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 lg:py-32 bg-secondary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight">
                {t.aboutPage.valuesTitle1}
                <span className="font-serif italic"> {t.aboutPage.valuesTitle2}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="bg-card p-8">
                  <h3 className="text-lg font-medium text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Production Capacity */}
        <section className="py-24 lg:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-foreground leading-tight mb-8">
                  {t.aboutPage.capacityTitle1}
                  <span className="font-serif italic"> {t.aboutPage.capacityTitle2}</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t.aboutPage.capacityP1}</p>
                  <p>{t.aboutPage.capacityP2}</p>
                </div>
                <ul className="mt-8 space-y-3">
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    {t.aboutPage.capacityItem1}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    {t.aboutPage.capacityItem2}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    {t.aboutPage.capacityItem3}
                  </li>
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-[16/9] relative overflow-hidden">
                  <Image
                    src="/images/knitting-machine.jpg"
                    alt="Yuvarlak örme makinesi"
                    fill
                    className="object-cover object-center"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Export Regions */}
        <section className="py-24 lg:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light text-primary-foreground leading-tight">
                {t.aboutPage.globalTitle1}
                <span className="font-serif italic"> {t.aboutPage.globalTitle2}</span>
              </h2>
              <p className="mt-4 text-primary-foreground/70 max-w-xl mx-auto">
                {t.aboutPage.globalDesc}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {exportRegions.map((region) => (
                <div key={region.region} className="text-center">
                  <h3 className="text-lg font-medium text-primary-foreground mb-2">
                    {region.region}
                  </h3>
                  <p className="text-sm text-primary-foreground/60">
                    {region.countries}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  )
}
