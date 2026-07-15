import * as React from "react"
import { Link, useLocation } from "wouter"
import { ShoppingBag, Menu, X, Globe } from "lucide-react"
import { useCart } from "@/context/cart"
import { useLanguage } from "@/context/language"
import { KanzLogo } from "@/components/logo"

export function Navbar() {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = React.useState(false);
  const { t, lang, setLang } = useLanguage();

  const navLinks = [
    { href: "/",          label: t("nav_home") },
    { href: "/menu",      label: t("nav_menu") },
    { href: "/locations", label: t("nav_locations") },
    { href: "/about",     label: t("nav_story") },
    { href: "/order",     label: t("nav_catering") },
  ];

  React.useEffect(() => { setIsOpen(false); }, [location]);

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 flex h-16 md:h-18 items-center justify-between gap-4">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Kanz Bakery home">
          <KanzLogo size={34} />
          <span className="font-serif text-xl text-foreground font-semibold tracking-tight leading-none">
            Kanz Bakery
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary whitespace-nowrap ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Language switcher — desktop */}
          <div className="hidden md:flex items-center gap-1 bg-muted rounded-full p-1 border border-border/50">
            <Globe className="h-4 w-4 text-muted-foreground ms-1.5 shrink-0" />
            {(["en", "fr", "ar"] as const).map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-2 py-1 text-xs font-medium rounded-full transition-colors ${
                  lang === code
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {code === "ar" ? "عر" : code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Cart */}
          <Link href="/cart" className="relative p-2" aria-label={t("nav_cart")}>
            <ShoppingBag className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
            {totalItems > 0 && (
              <span className="absolute top-0 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 text-foreground rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(p => !p)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden border-b bg-background/98 backdrop-blur">
          <div className="container mx-auto px-4 py-5 flex flex-col gap-1">

            {/* Lang row */}
            <div className="flex items-center gap-3 pb-4 mb-2 border-b border-border/40">
              <Globe className="h-5 w-5 text-muted-foreground shrink-0" />
              <div className="flex gap-2">
                {(["en", "fr", "ar"] as const).map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                      lang === code
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {code === "ar" ? "عربي" : code === "fr" ? "FR" : "EN"}
                  </button>
                ))}
              </div>
            </div>

            {/* Nav links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium py-3 px-2 rounded-xl border-b border-border/20 transition-colors ${
                  location === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
