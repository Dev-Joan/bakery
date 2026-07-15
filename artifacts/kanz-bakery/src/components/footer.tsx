import * as React from "react"
import { Link } from "wouter"
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone } from "lucide-react"
import { useLanguage } from "@/context/language"

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-foreground text-background py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-3xl font-semibold mb-6 block">Kanz</Link>
            <p className="text-muted-foreground/80 mb-6 max-w-sm">
              {t('footer_tagline')}
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground/80 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground/80 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground/80 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-background">{t('footer_explore')}</h4>
            <ul className="space-y-4">
              <li><Link href="/menu" className="text-muted-foreground/80 hover:text-primary transition-colors">{t('nav_menu')}</Link></li>
              <li><Link href="/about" className="text-muted-foreground/80 hover:text-primary transition-colors">{t('nav_story')}</Link></li>
              <li><Link href="/order" className="text-muted-foreground/80 hover:text-primary transition-colors">{t('nav_catering')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-background">{t('footer_contact')}</h4>
            <ul className="space-y-4 text-muted-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <span>123 Baker Street<br/>San Francisco, CA 94102</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span>(555) 123-4567</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-medium mb-6 text-background">{t('footer_hours')}</h4>
            <ul className="space-y-4 text-muted-foreground/80">
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="font-medium text-background">{t('footer_weekdays')}</p>
                  <p>7:00 AM - 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 shrink-0" />
                <div>
                  <p className="font-medium text-background">{t('footer_weekends')}</p>
                  <p>8:00 AM - 4:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="mt-16 pt-8 border-t border-border/20 text-center text-muted-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Kanz Bakery. {t('footer_rights')}</p>
        </div>
      </div>
    </footer>
  );
}