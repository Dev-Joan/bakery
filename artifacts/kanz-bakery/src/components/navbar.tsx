import * as React from "react"
import { Link, useLocation } from "wouter"
import { ShoppingBag, Menu, X, Globe } from "lucide-react"
import { useCart } from "@/context/cart"
import { useLanguage } from "@/context/language"

export function Navbar() {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = React.useState(false);
  const { t, lang, setLang } = useLanguage();

  const navLinks = [
    { href: "/", label: t('nav_home') },
    { href: "/menu", label: t('nav_menu') },
    { href: "/about", label: t('nav_story') },
    { href: "/order", label: t('nav_catering') },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" data-testid="link-home-logo">
          <span className="font-serif text-3xl text-foreground font-semibold tracking-tight">Kanz</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1 bg-secondary/20 rounded-full p-1 border border-border/50">
            <Globe className="h-4 w-4 text-muted-foreground mx-1" />
            <button onClick={() => setLang('en')} className={`px-2 py-1 text-xs font-medium rounded-full transition-colors ${lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>EN</button>
            <button onClick={() => setLang('fr')} className={`px-2 py-1 text-xs font-medium rounded-full transition-colors ${lang === 'fr' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>FR</button>
            <button onClick={() => setLang('ar')} className={`px-2 py-1 text-xs font-medium rounded-full transition-colors ${lang === 'ar' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>عر</button>
          </div>

          <Link href="/cart" className="relative p-2" data-testid="link-nav-cart">
            <ShoppingBag className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
            {totalItems > 0 && (
              <span className="absolute top-0 end-0 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </Link>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-b bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2 pb-4 border-b border-border/50">
              <Globe className="h-5 w-5 text-muted-foreground" />
              <div className="flex gap-2">
                <button onClick={() => setLang('en')} className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${lang === 'en' ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-foreground'}`}>EN</button>
                <button onClick={() => setLang('fr')} className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${lang === 'fr' ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-foreground'}`}>FR</button>
                <button onClick={() => setLang('ar')} className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${lang === 'ar' ? 'bg-primary text-primary-foreground' : 'bg-secondary/30 text-foreground'}`}>عر</button>
              </div>
            </div>
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-lg font-serif transition-colors py-2 border-b border-border/50 ${
                  location === link.href ? "text-primary" : "text-foreground"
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