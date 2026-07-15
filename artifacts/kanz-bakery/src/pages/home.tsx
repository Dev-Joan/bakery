import { useGetSummaryStats, useListMenuItems } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu-item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Star, Clock, Heart, Award } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@assets/generated_images/hero.jpg";
import { useLanguage } from "@/context/language";

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const { data: featuredItems, isLoading: isFeaturedLoading } = useListMenuItems({ featured: true });
  const { data: stats, isLoading: isStatsLoading } = useGetSummaryStats();
  const { t, lang } = useLanguage();

  /* Hero slides in from the start edge (left in LTR, right in RTL) */
  const heroSlide = {
    hidden:  { opacity: 0, x: lang === 'ar' ? 40 : -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="flex flex-col w-full min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Warm artisanal bakery counter"
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient always flows from the reading-start edge */}
          <div
            className={`absolute inset-0 ${
              lang === 'ar'
                ? 'bg-gradient-to-l'
                : 'bg-gradient-to-r'
            } from-background/95 via-background/70 to-background/20 dark:from-background dark:via-background/80 dark:to-transparent`}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div
            className="max-w-2xl"
            variants={heroSlide}
            initial="hidden"
            animate="visible"
          >
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold bg-primary/20 text-primary border-none mb-6">
              {t('home_badge')}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight text-foreground leading-[1.1] mb-6">
              {t('home_hero_title')}
            </h1>
            <p className="text-base md:text-xl text-foreground/80 mb-10 max-w-lg leading-relaxed">
              {t('home_hero_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base h-14 px-8 shadow-md w-full sm:w-auto">
                <Link href="/menu">{t('home_explore_menu')}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-14 px-8 bg-background/50 backdrop-blur-sm border-border w-full sm:w-auto">
                <Link href="/order">{t('home_order_catering')}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Feature Highlights ────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-card border-y border-border/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {[
              { Icon: Clock,  title: 'home_fresh_daily',  desc: 'home_fresh_daily_desc' },
              { Icon: Heart,  title: 'home_quality',      desc: 'home_quality_desc' },
              { Icon: Award,  title: 'home_artisan',      desc: 'home_artisan_desc' },
            ].map(({ Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="flex flex-col items-center text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl">{t(title)}</h3>
                <p className="text-muted-foreground text-sm md:text-base">{t(desc)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Items ────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl md:text-5xl mb-3">{t('home_from_oven')}</h2>
              <p className="text-muted-foreground">{t('home_from_oven_desc')}</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex text-primary hover:text-primary/80 hover:bg-primary/10 group shrink-0">
              <Link href="/menu">
                {t('home_view_menu')}
                <ArrowRight className={`ms-2 h-4 w-4 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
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
                <motion.div key={item.id} variants={fadeUp}>
                  <MenuItemCard item={item} />
                </motion.div>
              ))
            ) : (
              <p className="text-muted-foreground italic col-span-3 text-center py-12">
                Check back soon for our fresh baked goods.
              </p>
            )}
          </motion.div>

          {/* Mobile "View full menu" button */}
          <div className="mt-8 sm:hidden flex justify-center">
            <Button asChild variant="outline" className="w-full max-w-sm rounded-full">
              <Link href="/menu">{t('home_view_menu')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Top Rated ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-secondary/30 rounded-t-[3rem] mt-8 border-t border-border/40 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-3xl md:text-5xl mb-5">{t('home_favorites')}</h2>
            <p className="text-muted-foreground">{t('home_favorites_desc')}</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {isStatsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-16 w-16 rounded-xl shrink-0" />
                  <div className="space-y-2 py-1 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))
            ) : stats?.topRatedItems?.length ? (
              stats.topRatedItems.slice(0, 4).map(item => (
                <motion.div key={item.id} variants={fadeUp}>
                  <Link
                    href={`/menu/${item.id}`}
                    className="group flex items-center gap-4 bg-background p-4 rounded-2xl border border-border/50 hover:border-primary/40 hover:shadow-md transition-all"
                  >
                    <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-muted">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform group-hover:scale-110"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-muted-foreground/50">
                          <Star className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif font-medium line-clamp-1 group-hover:text-primary transition-colors text-sm md:text-base">
                        {item.name}
                      </h4>
                      <div className="flex items-center mt-1 text-sm">
                        <Star className="h-3.5 w-3.5 fill-primary text-primary me-1 shrink-0" />
                        <span className="font-medium text-foreground">{item.averageRating.toFixed(1)}</span>
                        <span className="text-muted-foreground ms-1">({item.ratingCount})</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : null}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}
        />
        <motion.div
          className="container relative z-10 mx-auto px-4 text-center max-w-3xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl mb-6">{t('home_planning')}</h2>
          <p className="text-primary-foreground/90 text-lg md:text-xl mb-10">
            {t('home_planning_desc')}
          </p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="rounded-full h-14 px-8 text-lg font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 w-full sm:w-auto"
          >
            <Link href="/order">{t('home_request_catering')}</Link>
          </Button>
        </motion.div>
      </section>

    </div>
  );
}
