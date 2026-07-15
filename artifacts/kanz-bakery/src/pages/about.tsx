import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import aboutImg from "@assets/generated_images/bakery/pastries.jpg";
import { Clock, MapPin, Phone, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language";

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } }
};

/* OpenStreetMap iframe centered on Hayes Valley, SF */
const OSM_SRC =
  "https://www.openstreetmap.org/export/embed.html" +
  "?bbox=-122.434%2C37.770%2C-122.414%2C37.782" +
  "&layer=mapnik" +
  "&marker=37.7762%2C-122.424";
const MAPS_LINK =
  "https://www.openstreetmap.org/?mlat=37.7762&mlon=-122.424#map=16/37.7762/-122.424";

export default function About() {
  const { t, lang } = useLanguage();
  const valuesArray = t('about_values_list').split(',');

  /* slide direction flips for RTL */
  const slideX = lang === 'ar' ? 40 : -40;

  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border/50 py-16 md:py-24">
        <motion.div
          className="container mx-auto px-4 md:px-6 text-center max-w-3xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <h1 className="font-serif text-4xl md:text-6xl mb-6">{t('about_title')}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('about_subtitle')}
          </p>
        </motion.div>
      </section>

      {/* ── Story Content ────────────────────────────────────────────── */}
      <section className="py-16 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

            {/* Photo */}
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: slideX }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg border border-border/50 bg-muted">
                <img
                  src={aboutImg}
                  alt="Baker dusting flour on artisan bread"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem]" />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              className="w-full lg:w-1/2 space-y-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.div variants={fadeUp}>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">{t('about_chapter')}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">{t('about_p1')}</p>
                <p className="text-muted-foreground text-lg leading-relaxed">{t('about_p2')}</p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-border/50"
              >
                <div>
                  <h3 className="font-serif text-xl mb-3 text-primary">{t('about_values')}</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    {valuesArray.map((v, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{v.trim()}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-3 text-primary">{t('about_team')}</h3>
                  <p className="text-muted-foreground">{t('about_team_desc')}</p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Map ─────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-10"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-3xl md:text-4xl mb-4">{t('about_map_title')}</h2>
            <p className="text-muted-foreground text-lg">{t('about_map_subtitle')}</p>
          </motion.div>

          <motion.div
            className="rounded-3xl overflow-hidden border border-border/50 shadow-md w-full"
            style={{ height: "min(420px, 60vw)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <iframe
              src={OSM_SRC}
              title="Kanz Bakery location map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          <motion.div
            className="mt-6 flex justify-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              {t('about_open_maps')}
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Visit Us ─────────────────────────────────────────────────── */}
      <section className="bg-foreground text-background py-16 md:py-28 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-14"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-background">{t('about_visit')}</h2>
            <p className="text-background/80 text-lg">{t('about_visit_desc')}</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Location */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10"
            >
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">{t('about_location')}</h3>
              <p className="text-background/70 text-sm leading-relaxed">
                123 Baker Street<br />San Francisco, CA 94102
              </p>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10"
            >
              <Clock className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">{t('footer_hours')}</h3>
              <p className="text-background/70 text-sm mb-1">{t('footer_weekdays')}: 7am – 6pm</p>
              <p className="text-background/70 text-sm">{t('footer_weekends')}: 8am – 4pm</p>
            </motion.div>

            {/* Contact */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10"
            >
              <Phone className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">{t('footer_contact')}</h3>
              <p className="text-background/70 text-sm mb-1">(555) 123-4567</p>
              <p className="text-background/70 text-sm">hello@kanzbakery.com</p>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-14 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <Button
              asChild
              size="lg"
              className="rounded-full h-14 px-8 border-none bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/menu">{t('about_see_baking')}</Link>
            </Button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
