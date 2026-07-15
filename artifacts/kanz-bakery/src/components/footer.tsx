import * as React from "react"
import { Link } from "wouter"
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone } from "lucide-react"
import { useLanguage } from "@/context/language"
import { KanzLogo } from "@/components/logo"

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">

          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              {/* Light logo variant on dark footer background */}
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="36" height="36" rx="9" fill="white" fillOpacity="0.15" />
                <rect x="6" y="18" width="24" height="11" rx="3" fill="white" fillOpacity="0.22" />
                <path d="M8 18 C8 11 28 11 28 18" stroke="white" strokeWidth="2" strokeLinecap="round" fill="white" fillOpacity="0.30" />
                <path d="M14 17 Q16 13 18 13" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M18 17 Q20 11.5 22 12" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="27" cy="9" r="2.6" fill="white" fillOpacity="0.90" />
                <circle cx="27" cy="9" r="1.2" fill="hsl(337 52% 62%)" />
                <path d="M27 11.6 V14" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="font-serif text-xl font-semibold text-background leading-none">Kanz Bakery</span>
            </Link>
            <p className="text-background/60 mb-6 max-w-xs text-sm leading-relaxed">
              {t('footer_tagline')}
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-background/60 hover:text-primary transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-5 text-background">{t('footer_explore')}</h4>
            <ul className="space-y-3">
              <li><Link href="/menu"  className="text-background/60 hover:text-primary transition-colors text-sm">{t('nav_menu')}</Link></li>
              <li><Link href="/about" className="text-background/60 hover:text-primary transition-colors text-sm">{t('nav_story')}</Link></li>
              <li><Link href="/order" className="text-background/60 hover:text-primary transition-colors text-sm">{t('nav_catering')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-5 text-background">{t('footer_contact')}</h4>
            <ul className="space-y-3 text-background/60 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <span>123 Baker Street<br />San Francisco, CA 94102</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-5 text-background">{t('footer_hours')}</h4>
            <ul className="space-y-3 text-background/60 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="font-medium text-background">{t('footer_weekdays')}</p>
                  <p>7:00 AM – 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-4 shrink-0" />
                <div>
                  <p className="font-medium text-background">{t('footer_weekends')}</p>
                  <p>8:00 AM – 4:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-background/10 text-center text-background/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Kanz Bakery. {t('footer_rights')}</p>
        </div>
      </div>
    </footer>
  );
}
