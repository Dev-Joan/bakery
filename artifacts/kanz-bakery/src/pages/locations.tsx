import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, ExternalLink, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/language";
import "leaflet/dist/leaflet.css";

/* ── Branch data ─────────────────────────────────────────────────────── */
const branches = [
  {
    id: 1,
    key: "olaya",
    lat: 24.6960,
    lng: 46.6882,
    mapsUrl: "https://maps.google.com/?q=24.6960,46.6882",
    address_en: "Olaya Street, Al Olaya District, Riyadh",
    address_ar: "شارع العليا، حي العليا، الرياض",
    address_fr: "Rue Olaya, Quartier Al Olaya, Riyad",
    phone: "+966 11 234 5678",
    weekdays_en: "Sat – Thu: 7 AM – 10 PM",
    weekdays_ar: "السبت – الخميس: ٧ص – ١٠م",
    weekdays_fr: "Sam – Jeu : 7h – 22h",
    weekends_en: "Fri: 1 PM – 11 PM",
    weekends_ar: "الجمعة: ١م – ١١م",
    weekends_fr: "Ven : 13h – 23h",
  },
  {
    id: 2,
    key: "nakheel",
    lat: 24.7533,
    lng: 46.7136,
    mapsUrl: "https://maps.google.com/?q=24.7533,46.7136",
    address_en: "King Fahd Road, Al Nakheel District, Riyadh",
    address_ar: "طريق الملك فهد، حي النخيل، الرياض",
    address_fr: "Route du Roi Fahd, Quartier Al Nakheel, Riyad",
    phone: "+966 11 345 6789",
    weekdays_en: "Sat – Thu: 7 AM – 10 PM",
    weekdays_ar: "السبت – الخميس: ٧ص – ١٠م",
    weekdays_fr: "Sam – Jeu : 7h – 22h",
    weekends_en: "Fri: 1 PM – 11 PM",
    weekends_ar: "الجمعة: ١م – ١١م",
    weekends_fr: "Ven : 13h – 23h",
  },
  {
    id: 3,
    key: "hittin",
    lat: 24.7167,
    lng: 46.6250,
    mapsUrl: "https://maps.google.com/?q=24.7167,46.6250",
    address_en: "Hittin District, West Riyadh",
    address_ar: "حي حطين، غرب الرياض",
    address_fr: "Quartier Hittin, Ouest de Riyad",
    phone: "+966 11 456 7890",
    weekdays_en: "Sat – Thu: 7 AM – 10 PM",
    weekdays_ar: "السبت – الخميس: ٧ص – ١٠م",
    weekdays_fr: "Sam – Jeu : 7h – 22h",
    weekends_en: "Fri: 1 PM – 11 PM",
    weekends_ar: "الجمعة: ١م – ١١م",
    weekends_fr: "Ven : 13h – 23h",
  },
];

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ── Interactive Leaflet Map (lazy component) ────────────────────────── */
function BranchMap({ active, onSelect }: { active: number; onSelect: (id: number) => void }) {
  const mapRef    = useRef<HTMLDivElement>(null);
  const leafRef   = useRef<any>(null);  // L instance
  const mapInst   = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  /* Caramel colour for selected pin, sage for inactive */
  const PIN_ACTIVE   = "#C68B59";
  const PIN_INACTIVE = "#A3B18A";
  const BROWN        = "#5C3A21";

  function pinHtml(color: string, num: number) {
    return `
      <div style="
        width:36px;height:42px;
        display:flex;flex-direction:column;align-items:center;
        filter:drop-shadow(0 3px 6px rgba(0,0,0,0.28));
      ">
        <div style="
          width:36px;height:36px;
          background:${color};
          border:3px solid ${BROWN};
          border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);
          display:flex;align-items:center;justify-content:center;
        ">
          <span style="
            transform:rotate(45deg);
            color:white;
            font-weight:700;
            font-size:13px;
            font-family:'DM Sans',sans-serif;
            line-height:1;
          ">${num}</span>
        </div>
      </div>`;
  }

  useEffect(() => {
    if (!mapRef.current) return;
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !mapRef.current) return;
      leafRef.current = L;

      if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; }

      const center: [number, number] = [24.7220, 46.6756];
      const map = L.map(mapRef.current, {
        center,
        zoom: 11,
        zoomControl: false,
        attributionControl: false,
      });
      mapInst.current = map;

      L.control.zoom({ position: "bottomright" }).addTo(map);
      L.control.attribution({ prefix: false })
        .addAttribution('© <a href="https://www.openstreetmap.org/copyright">OSM</a>')
        .addTo(map);

      /* Warm-tinted map tiles */
      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { maxZoom: 19 }
      ).addTo(map);

      /* Place markers */
      markersRef.current = branches.map((b, i) => {
        const icon = L.divIcon({
          className: "",
          html: pinHtml(i + 1 === active ? PIN_ACTIVE : PIN_INACTIVE, i + 1),
          iconSize:   [36, 42],
          iconAnchor: [18, 42],
          popupAnchor:[0, -46],
        });
        const m = L.marker([b.lat, b.lng], { icon })
          .addTo(map)
          .on("click", () => onSelect(b.id));
        return m;
      });
    });

    return () => {
      cancelled = true;
      if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Update pins + fly when active branch changes */
  useEffect(() => {
    const L = leafRef.current;
    const map = mapInst.current;
    if (!L || !map) return;

    markersRef.current.forEach((m, i) => {
      const b   = branches[i];
      const col = b.id === active ? PIN_ACTIVE : PIN_INACTIVE;
      m.setIcon(
        L.divIcon({
          className: "",
          html: pinHtml(col, i + 1),
          iconSize:   [36, 42],
          iconAnchor: [18, 42],
          popupAnchor:[0, -46],
        })
      );
    });

    const branch = branches.find(b => b.id === active);
    if (branch) map.flyTo([branch.lat, branch.lng], 14, { duration: 0.9 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div
      ref={mapRef}
      className="w-full h-full rounded-3xl overflow-hidden"
      style={{ minHeight: 340 }}
    />
  );
}

/* ── Main page ───────────────────────────────────────────────────────── */
export default function Locations() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(1);

  const addr = (b: typeof branches[0]) =>
    lang === "ar" ? b.address_ar : lang === "fr" ? b.address_fr : b.address_en;
  const weekdays = (b: typeof branches[0]) =>
    lang === "ar" ? b.weekdays_ar : lang === "fr" ? b.weekdays_fr : b.weekdays_en;
  const weekends = (b: typeof branches[0]) =>
    lang === "ar" ? b.weekends_ar : lang === "fr" ? b.weekends_fr : b.weekends_en;

  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="bg-card border-b border-border/50 py-14 md:py-20">
        <motion.div
          className="container mx-auto px-4 md:px-6 text-center max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <MapPin className="h-4 w-4" />
            {t("locations_badge")}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl mb-4">{t("locations_title")}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {t("locations_subtitle")}
          </p>
        </motion.div>
      </section>

      {/* ── Map + Branch cards ─────────────────────────────────── */}
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Branch selector — left side */}
          <motion.div
            className="w-full lg:w-80 shrink-0 space-y-4"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {branches.map((b, i) => {
              const isActive = b.id === active;
              return (
                <motion.button
                  key={b.id}
                  variants={fadeUp}
                  onClick={() => setActive(b.id)}
                  className={`w-full text-start p-5 rounded-2xl border-2 transition-all duration-200 ${
                    isActive
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border/60 bg-card hover:border-primary/50 hover:bg-card"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                        style={{
                          background: isActive ? "#C68B59" : "#A3B18A",
                          color: "#fff",
                        }}
                      >
                        {i + 1}
                      </span>
                      <h3 className="font-serif text-lg leading-tight">
                        {t(`locations_branch_${b.id}_name`)}
                      </h3>
                    </div>
                    <ChevronRight
                      className={`h-5 w-5 shrink-0 transition-colors ${
                        isActive ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                      <span>{addr(b)}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                      <div>
                        <p>{weekdays(b)}</p>
                        <p>{weekends(b)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-primary" />
                      <span dir="ltr">{b.phone}</span>
                    </div>
                  </div>

                  {isActive && (
                    <a
                      href={b.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t("locations_get_directions")}
                    </a>
                  )}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Map — right side */}
          <motion.div
            className="flex-1 rounded-3xl overflow-hidden border border-border/50 shadow-md"
            style={{ height: "min(560px, 80vw)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <BranchMap active={active} onSelect={setActive} />
          </motion.div>

        </div>
      </section>

      {/* ── Bottom detail cards for mobile context ─────────────── */}
      <section className="bg-card border-t border-border/50 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {branches.map((b, i) => (
              <motion.div
                key={b.id}
                variants={fadeUp}
                className="text-center p-6 rounded-2xl bg-background border border-border/50"
              >
                <span
                  className="h-10 w-10 rounded-full mx-auto mb-4 flex items-center justify-center font-bold text-white text-sm"
                  style={{ background: "#C68B59" }}
                >
                  {i + 1}
                </span>
                <h3 className="font-serif text-lg mb-2">{t(`locations_branch_${b.id}_name`)}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-1">{addr(b)}</p>
                <p className="text-muted-foreground text-sm">{b.phone}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
}
