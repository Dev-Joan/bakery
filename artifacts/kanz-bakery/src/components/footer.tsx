import * as React from "react"
import { Link } from "wouter"
import { Instagram, Facebook, Twitter, MapPin, Clock, Phone } from "lucide-react"
import { useLanguage } from "@/context/language"
import { KanzLogo } from "@/components/logo"

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ background: "#5C3A21" }} className="text-white py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">

          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <KanzLogo size={34} inverted />
              <span className="font-serif text-xl font-semibold leading-none text-white">
                Kanz Bakery
              </span>
            </Link>
            <p className="text-white/55 mb-6 text-sm leading-relaxed max-w-xs">
              {t("footer_tagline")}
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-white/55 hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-base font-medium mb-5 text-white">{t("footer_explore")}</h4>
            <ul className="space-y-3">
              {[
                { href: "/menu",      label: t("nav_menu") },
                { href: "/locations", label: t("nav_locations") },
                { href: "/about",     label: t("nav_story") },
                { href: "/order",     label: t("nav_catering") },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-white/55 hover:text-white transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-base font-medium mb-5 text-white">{t("footer_contact")}</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "#C68B59" }} />
                <span>{t("footer_riyadh")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" style={{ color: "#C68B59" }} />
                <span dir="ltr">+966 11 234 5678</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-base font-medium mb-5 text-white">{t("footer_hours")}</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "#C68B59" }} />
                <div>
                  <p className="font-medium text-white/80">{t("footer_weekdays")}</p>
                  <p>7:00 AM – 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-4 shrink-0" />
                <div>
                  <p className="font-medium text-white/80">{t("footer_weekends")}</p>
                  <p>1:00 PM – 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-14 pt-8 border-t border-white/10 text-center text-white/30 text-sm">
          <p>&copy; {new Date().getFullYear()} Kanz Bakery. {t("footer_rights")}</p>
        </div>
      </div>
    </footer>
  );
}
