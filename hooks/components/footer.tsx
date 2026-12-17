"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t, language } = useLanguage()

  const footerLinks = {
    company: [
      { label: t.nav.about, href: "/about" },
      { label: t.nav.products, href: "/products" },
      { label: t.nav.contact, href: "/contact" },
    ],
    products: [
      { label: "Double Face", href: "/products?category=double-face" },
      { label: language === "ru" ? "Дайвер" : language === "en" ? "Diver" : "Dalgıç", href: "/products?category=dalgic" },
      { label: language === "ru" ? "Рибана" : language === "en" ? "Rib" : "Ribana", href: "/products?category=ribana" },
      { label: language === "ru" ? "Рашель" : language === "en" ? "Raschel" : "Raşel", href: "/products?category=rasel" },
    ],
  }

  const companyLabel = language === "en" ? "Company" : language === "ru" ? "Компания" : "Şirket"
  const privacyLabel = language === "en" ? "Privacy Policy" : language === "ru" ? "Политика конфиденциальности" : "Gizlilik Politikası"
  const termsLabel = language === "en" ? "Terms of Use" : language === "ru" ? "Условия использования" : "Kullanım Koşulları"

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-light tracking-[0.3em] text-primary-foreground">
                OLIVE
              </span>
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">
              {companyLabel}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">
              {t.footer.products}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">
              {t.footer.contact}
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/70">
                  Telsiz Mah. Dursun Kılıç Cad. No:39-41/A, Zeytinburnu, İstanbul
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a
                  href="tel:+905350277832"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  +90 535 027 78 32
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a
                  href="mailto:olivetekstil@gmail.com"
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  olivetekstil@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/50">
              &copy; {new Date().getFullYear()} Olive Tekstil. {t.footer.rights}
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                {privacyLabel}
              </Link>
              <Link
                href="/terms"
                className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                {termsLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
