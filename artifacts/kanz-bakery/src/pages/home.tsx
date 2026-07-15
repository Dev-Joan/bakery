import { useGetSummaryStats, useListMenuItems } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu-item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Star, Clock, Heart, Award } from "lucide-react";
import heroImg from "@assets/generated_images/hero.jpg";

export default function Home() {
  const { data: featuredItems, isLoading: isFeaturedLoading } = useListMenuItems({ featured: true });
  const { data: stats, isLoading: isStatsLoading } = useGetSummaryStats();

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Warm artisanal bakery counter" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30 dark:from-background dark:via-background/80 dark:to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <Badge className="mb-6 bg-primary/20 text-primary hover:bg-primary/30 border-none px-3 py-1 text-sm rounded-full">
              Artisanal & Handcrafted
            </Badge>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-foreground leading-[1.1] mb-6">
              Golden mornings start here.
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-lg leading-relaxed">
              Experience the warmth of our neighborhood bakery. Freshly milled flour, pure butter, and hours of patience in every bite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base h-14 px-8 shadow-md">
                <Link href="/menu">Explore Our Menu</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur-sm border-border">
                <Link href="/order">Order for Catering</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 bg-card border-y border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl">Baked Fresh Daily</h3>
              <p className="text-muted-foreground">Our ovens start at 3 AM so you can enjoy pastries still warm from the hearth.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl">Quality Ingredients</h3>
              <p className="text-muted-foreground">We source organic stone-ground flour and European-style cultured butter.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl">Artisan Technique</h3>
              <p className="text-muted-foreground">Slow fermentation and traditional methods for complex flavor and perfect crusts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div className="max-w-xl">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">From the Oven</h2>
              <p className="text-muted-foreground text-lg">Our seasonal favorites and beloved classics, crafted with care.</p>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex text-primary hover:text-primary/80 hover:bg-primary/10 group">
              <Link href="/menu">
                View Full Menu 
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isFeaturedLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-4">
                  <Skeleton className="aspect-[4/3] rounded-2xl" />
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              ))
            ) : featuredItems?.length ? (
              featuredItems.slice(0, 3).map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))
            ) : (
              <p className="text-muted-foreground italic col-span-3 text-center py-12">Check back soon for our fresh baked goods.</p>
            )}
          </div>
          
          <div className="mt-10 md:hidden flex justify-center">
            <Button asChild variant="outline" className="w-full max-w-sm rounded-full">
              <Link href="/menu">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Top Rated Section */}
      <section className="py-24 bg-secondary/30 rounded-t-[3rem] mt-12 border-t border-border/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Customer Favorites</h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Here are the pastries our community loves the most.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isStatsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex space-x-4">
                  <Skeleton className="h-20 w-20 rounded-xl" />
                  <div className="space-y-2 py-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              ))
            ) : stats?.topRatedItems?.length ? (
              stats.topRatedItems.slice(0, 4).map(item => (
                <Link key={item.id} href={`/menu/${item.id}`} className="group flex items-center space-x-4 bg-background p-4 rounded-2xl border border-border/50 hover:border-primary/40 hover:shadow-md transition-all">
                  <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-muted">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-muted-foreground/50">
                        <Star className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-serif font-medium line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h4>
                    <div className="flex items-center mt-1 text-sm">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary mr-1" />
                      <span className="font-medium text-foreground">{item.averageRating.toFixed(1)}</span>
                      <span className="text-muted-foreground ml-1">({item.ratingCount})</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : null}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-serif text-4xl md:text-6xl mb-6">Planning an event?</h2>
          <p className="text-primary-foreground/90 text-xl mb-10">
            From morning meetings to wedding brunches, let us bring the warmth of Kanz Bakery to your table.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full h-14 px-8 text-lg font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <Link href="/order">Request Catering</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

// Simple Badge inline since we might not have it in components/ui yet
function Badge({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${className}`} {...props}>
      {children}
    </div>
  )
}
