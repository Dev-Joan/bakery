import { useGetSummaryStats, useListMenuItems } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/menu-item-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Star, Clock, Heart, Award, Flame } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@assets/generated_images/hero.jpg";
import { useLanguage } from "@/context/language";
import { getItemImage } from "@/lib/category-images";

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

/* ── Asymmetric featured-items layout ───────────────────────────────── */
function FeaturedOvenSection({ items, isLoading, t, lang }: {
  items: any[] | undefined;
  isLoading: boolean;
  t: (k: string) => string;
  lang: string;
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
        <Skeleton className="aspect-[3/2] rounded-3xl" />
        <div className="flex flex-col gap-6">
          <Skeleton className="aspect-[4/3] rounded-3xl" />
          <Skeleton className="aspect-[4/3] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!items?.length) {
    return (
      <p className="text-muted-foreground italic text-center py-12">
        Check back soon for our fresh baked goods.
      </p>
    );
  }

  const [hero, ...rest] = items.slice(0, 3);
  const heroImage = hero.imageUrl || getItemImage(hero.name, hero.categoryName);
  const sideItems = rest.slice(0, 2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[5fr_3fr] gap-6 items-stretch">

      {/* ── Large hero card ──────────────────────────────────────── */}
      <motion.div variants={fadeUp}>
        <Link href={`/menu/${hero.id}`} className="group block h-full">
          <div
            className="relative h-full min-h-[320px] lg:min-h-[440px] rounded-3xl overflow-hidden"
            style={{ background: "#5C3A21" }}
          >
            {/* Background image */}
            {heroImage && (
              <img
                src={heroImage}
                alt={hero.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}

            {/* Gradient overlay — bottom-heavy */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.05) 100%)"
              }}
            />

            {/* Label badge */}
            <div className="absolute top-5 start-5">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: "#C68B59", color: "#fff" }}
              >
                <Flame className="h-3 w-3" />
                {t("home_oven_label")}
              </span>
            </div>

            {/* Featured badge */}
            {hero.isFeatured && (
              <div className="absolute top-5 end-5">
                <span className="inline-flex px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm text-white border border-white/30">
                  {t("menu_featured")}
                </span>
              </div>
            )}

            {/* Bottom content */}
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-white mb-1 drop-shadow-sm">
                    {hero.name}
                  </h3>
                  {hero.description && (
                    <p className="text-white/75 text-sm line-clamp-2 max-w-sm">
                      {hero.description}
                    </p>
                  )}
                  {hero.averageRating ? (
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-white text-sm font-medium">{hero.averageRating.toFixed(1)}</span>
                      <span className="text-white/60 text-sm">({hero.ratingCount})</span>
                    </div>
                  ) : null}
                </div>
                <div className="text-end shrink-0">
                  <p className="text-white/70 text-xs mb-1">{t("menu_featured")}</p>
                  <p className="font-serif text-2xl text-white font-medium">${hero.price.toFixed(2)}</p>
                </div>
              </div>

              <div
                className="mt-5 w-full py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200 group-hover:opacity-90"
                style={{ background: "#C68B59", color: "#fff" }}
              >
                {t("item_add_to_cart")} →
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* ── Two stacked side cards ───────────────────────────────── */}
      <motion.div className="flex flex-row lg:flex-col gap-6" variants={stagger}>
        {sideItems.map((item) => {
          const img = item.imageUrl || getItemImage(item.name, item.categoryName);
          return (
            <motion.div key={item.id} variants={fadeUp} className="flex-1 lg:flex-none">
              <Link href={`/menu/${item.id}`} className="group block h-full">
                <div
                  className="relative h-full min-h-[160px] lg:min-h-[200px] rounded-2xl overflow-hidden"
                  style={{ background: "#A3B18A" }}
                >
                  {img && (
                    <img
                      src={img}
                      alt={item.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.10) 70%)"
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-serif text-base text-white line-clamp-1">{item.name}</h4>
                      {item.averageRating ? (
                        <div className="flex items-center gap-1 mt-0.5">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="text-white/80 text-xs">{item.averageRating.toFixed(1)}</span>
                        </div>
                      ) : null}
                    </div>
                    <span className="font-medium text-white text-sm shrink-0">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

    </div>
  );
}

export default function Home() {
  const { data: featuredItems, isLoading: isFeaturedLoading } = useListMenuItems({ featured: true });
  const { data: stats, isLoading: isStatsLoading } = useGetSummaryStats();
  const { t, lang } = useLanguage();

  const heroSlide = {
    hidden:  { opacity: 0, x: lang === 'ar' ? 40 : -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="flex flex-col w-full min-h-screen">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Warm artisanal bakery" className="w-full h-full object-cover object-center" />
          <div
            className="absolute inset-0"
            style={{
              background: lang === 'ar'
                ? "linear-gradient(to left, hsl(40 46% 95% / 0.96), hsl(40 46% 95% / 0.72), hsl(40 46% 95% / 0.1))"
                : "linear-gradient(to right, hsl(40 46% 95% / 0.96), hsl(40 46% 95% / 0.72), hsl(40 46% 95% / 0.1))"
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div className="max-w-xl" variants={heroSlide} initial="hidden" animate="visible">
            <div
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold mb-6"
              style={{ background: "#C68B5922", color: "#5C3A21", border: "1px solid #C68B5944" }}
            >
              {t("home_badge")}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-tight leading-[1.1] mb-6" style={{ color: "#5C3A21" }}>
              {t("home_hero_title")}
            </h1>
            <p className="text-base md:text-xl mb-10 max-w-lg leading-relaxed" style={{ color: "#5C3A2199" }}>
              {t("home_hero_subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full text-base h-14 px-8 shadow-md w-full sm:w-auto">
                <Link href="/menu">{t("home_explore_menu")}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-14 px-8 w-full sm:w-auto">
                <Link href="/order">{t("home_order_catering")}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Three pillars ─────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-card border-y border-border/50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 max-w-4xl mx-auto"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {[
              { Icon: Clock,  title: "home_fresh_daily",  desc: "home_fresh_daily_desc" },
              { Icon: Heart,  title: "home_quality",      desc: "home_quality_desc" },
              { Icon: Award,  title: "home_artisan",      desc: "home_artisan_desc" },
            ].map(({ Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="flex flex-col items-center text-center space-y-4">
                <div
                  className="h-14 w-14 rounded-full flex items-center justify-center"
                  style={{ background: "#C68B5918", color: "#C68B59" }}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl">{t(title)}</h3>
                <p className="text-muted-foreground text-sm md:text-base">{t(desc)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Today's Bake — editorial asymmetric layout ────────────── */}
      <section className="py-20 md:py-28 overflow-hidden" style={{ background: "#F8F4EC" }}>
        <div className="container mx-auto px-4 md:px-6">

          {/* Section header */}
          <motion.div
            className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div>
              {/* decorative rule */}
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px w-8" style={{ background: "#C68B59" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#C68B59" }}>
                  {t("home_oven_label")}
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl">{t("home_oven_title")}</h2>
              <p className="text-muted-foreground mt-2">{t("home_oven_subtitle")}</p>
            </div>
            <Button
              asChild
              variant="ghost"
              className="hidden sm:flex group shrink-0"
              style={{ color: "#C68B59" }}
            >
              <Link href="/menu">
                {t("home_view_menu")}
                <ArrowRight className={`ms-2 h-4 w-4 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
              </Link>
            </Button>
          </motion.div>

          {/* Editorial grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <FeaturedOvenSection
              items={featuredItems}
              isLoading={isFeaturedLoading}
              t={t}
              lang={lang}
            />
          </motion.div>

          {/* Mobile CTA */}
          <div className="mt-8 sm:hidden">
            <Button asChild variant="outline" className="w-full rounded-full">
              <Link href="/menu">{t("home_view_menu")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Top Rated ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 overflow-hidden" style={{ background: "#A3B18A18" }}>
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-3xl md:text-5xl mb-5">{t("home_favorites")}</h2>
            <p className="text-muted-foreground">{t("home_favorites_desc")}</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {isStatsLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex gap-4">
                    <Skeleton className="h-16 w-16 rounded-xl shrink-0" />
                    <div className="space-y-2 py-1 flex-1">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))
              : stats?.topRatedItems?.slice(0, 4).map((item) => (
                  <motion.div key={item.id} variants={fadeUp}>
                    <Link
                      href={`/menu/${item.id}`}
                      className="group flex items-center gap-4 bg-card p-4 rounded-2xl border border-border/50 hover:border-primary/50 hover:shadow-md transition-all"
                    >
                      <div className="h-16 w-16 shrink-0 rounded-xl overflow-hidden bg-muted">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-muted-foreground/40">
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
                          <span className="font-medium">{item.averageRating.toFixed(1)}</span>
                          <span className="text-muted-foreground ms-1">({item.ratingCount})</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))
            }
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 relative overflow-hidden" style={{ background: "#5C3A21" }}>
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }}
        />
        <motion.div
          className="container relative z-10 mx-auto px-4 text-center max-w-3xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl mb-6 text-white">{t("home_planning")}</h2>
          <p className="text-white/70 text-lg md:text-xl mb-10">{t("home_planning_desc")}</p>
          <Button
            asChild
            size="lg"
            className="rounded-full h-14 px-8 text-lg font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 w-full sm:w-auto"
            style={{ background: "#C68B59", color: "#fff" }}
          >
            <Link href="/order">{t("home_request_catering")}</Link>
          </Button>
        </motion.div>
      </section>

    </div>
  );
}
