import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, ExternalLink, Navigation } from "lucide-react";
import { useLanguage } from "@/context/language";
import "leaflet/dist/leaflet.css";

/* ── Branch data ────────────────────────────────────────────────────────── */
const branches = [
  {
    id: 1,
    key: "olaya",
    lat: 24.6960,
    lng: 46.6882,
    mapsUrl: "https://maps.google.com/?q=24.6960,46.6882",
    address_en: "Olaya Street, Al Olaya District",
    address_ar: "شارع العليا، حي العليا",
    address_fr: "Rue Olaya, Quartier Al Olaya",
    phone: "+966 11 234 5678",
    weekdays_en: "Sat – Thu  ·  7:00 AM – 10:00 PM",
    weekdays_ar: "السبت – الخميس  ·  ٧:٠٠ص – ١٠:٠٠م",
    weekdays_fr: "Sam – Jeu  ·  7h00 – 22h00",
    weekends_en: "Friday  ·  1:00 PM – 11:00 PM",
    weekends_ar: "الجمعة  ·  ١:٠٠م – ١١:٠٠م",
    weekends_fr: "Vendredi  ·  13h00 – 23h00",
  },
  {
    id: 2,
    key: "nakheel",
    lat: 24.7533,
    lng: 46.7136,
    mapsUrl: "https://maps.google.com/?q=24.7533,46.7136",
    address_en: "King Fahd Road, Al Nakheel District",
    address_ar: "طريق الملك فهد، حي النخيل",
    address_fr: "Route du Roi Fahd, Quartier Al Nakheel",
    phone: "+966 11 345 6789",
    weekdays_en: "Sat – Thu  ·  7:00 AM – 10:00 PM",
    weekdays_ar: "السبت – الخميس  ·  ٧:٠٠ص – ١٠:٠٠م",
    weekdays_fr: "Sam – Jeu  ·  7h00 – 22h00",
    weekends_en: "Friday  ·  1:00 PM – 11:00 PM",
    weekends_ar: "الجمعة  ·  ١:٠٠م – ١١:٠٠م",
    weekends_fr: "Vendredi  ·  13h00 – 23h00",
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
    weekdays_en: "Sat – Thu  ·  7:00 AM – 10:00 PM",
    weekdays_ar: "السبت – الخميس  ·  ٧:٠٠ص – ١٠:٠٠م",
    weekdays_fr: "Sam – Jeu  ·  7h00 – 22h00",
    weekends_en: "Friday  ·  1:00 PM – 11:00 PM",
    weekends_ar: "الجمعة  ·  ١:٠٠م – ١١:٠٠م",
    weekends_fr: "Vendredi  ·  13h00 – 23h00",
  },
];

/* ── Map component ──────────────────────────────────────────────────────── */
function BranchMap({ active, onSelect }: { active: number; onSelect: (id: number) => void }) {
  const mapRef    = useRef<HTMLDivElement>(null);
  const leafRef   = useRef<any>(null);
  const mapInst   = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  const CARAMEL  = "#C68B59";
  const BROWN    = "#5C3A21";
  const SAGE     = "#8FA87A";
  const WHITE    = "#FFFFFF";

  function makePinSvg(active: boolean, num: number) {
    const fill   = active ? CARAMEL : WHITE;
    const stroke = active ? BROWN   : SAGE;
    const text   = active ? WHITE   : BROWN;
    const shadow = active ? "0 4px 14px rgba(92,58,33,0.35)" : "0 2px 8px rgba(0,0,0,0.18)";
    return `
      <div style="
        position:relative;
        width:40px;height:48px;
        filter:drop-shadow(0 4px 10px rgba(0,0,0,0.22));
      ">
        <svg width="40" height="48" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 2C10.059 2 2 10.059 2 20C2 31.5 20 46 20 46C20 46 38 31.5 38 20C38 10.059 29.941 2 20 2Z"
            fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2.5 : 1.8}"/>
          <text x="20" y="24" text-anchor="middle" dominant-baseline="middle"
            font-family="'DM Sans',system-ui,sans-serif" font-size="14" font-weight="700"
            fill="${text}">${num}</text>
        </svg>
      </div>`;
  }

  /* Initial map setup */
  useEffect(() => {
    if (!mapRef.current) return;
    let cancelled = false;

    import("leaflet").then((L) => {
      if (cancelled || !mapRef.current) return;
      leafRef.current = L;

      if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; }

      const center: [number, number] = [24.7150, 46.6750];
      const map = L.map(mapRef.current, {
        center,
        zoom: 11,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
      });
      mapInst.current = map;

      L.control.zoom({ position: "bottomright" }).addTo(map);
      L.control.attribution({ prefix: false })
        .addAttribution('© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> · © <a href="https://carto.com" target="_blank">CARTO</a>')
        .addTo(map);

      /* CartoDB Positron — clean, light, minimal */
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        { maxZoom: 19, subdomains: "abcd" }
      ).addTo(map);

      /* Place markers */
      markersRef.current = branches.map((b, i) => {
        const isActive = b.id === 1; // first branch active initially
        const icon = L.divIcon({
          className: "",
          html: makePinSvg(isActive, i + 1),
          iconSize:    [40, 48],
          iconAnchor:  [20, 48],
          popupAnchor: [0, -52],
        });
        return L.marker([b.lat, b.lng], { icon })
          .addTo(map)
          .on("click", () => onSelect(b.id));
      });
    });

    return () => {
      cancelled = true;
      if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Update pins + fly when active changes */
  useEffect(() => {
    const L   = leafRef.current;
    const map = mapInst.current;
    if (!L || !map) return;

    markersRef.current.forEach((m, i) => {
      const isActive = branches[i].id === active;
      m.setIcon(L.divIcon({
        className: "",
        html: makePinSvg(isActive, i + 1),
        iconSize:    [40, 48],
        iconAnchor:  [20, 48],
        popupAnchor: [0, -52],
      }));
    });

    const branch = branches.find(b => b.id === active);
    if (branch) map.flyTo([branch.lat, branch.lng], 14, { animate: true, duration: 0.8 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return <div ref={mapRef} className="w-full h-full" />;
}

/* ── Main page ──────────────────────────────────────────────────────────── */
export default function Locations() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(1);

  const activeBranch = branches.find(b => b.id === active)!;

  const addr = (b: typeof branches[0]) =>
    lang === "ar" ? b.address_ar : lang === "fr" ? b.address_fr : b.address_en;
  const weekdays = (b: typeof branches[0]) =>
    lang === "ar" ? b.weekdays_ar : lang === "fr" ? b.weekdays_fr : b.weekdays_en;
  const weekends = (b: typeof branches[0]) =>
    lang === "ar" ? b.weekends_ar : lang === "fr" ? b.weekends_fr : b.weekends_en;

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 64px)", minHeight: 600 }}>

      {/* ── Mobile header strip ───────────────────────────────────── */}
      <div className="md:hidden bg-card border-b border-border/50 px-4 py-4">
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          <span className="text-xs font-medium text-primary uppercase tracking-widest">
            {t("locations_badge")}
          </span>
        </div>
        <h1 className="font-serif text-2xl">{t("locations_title")}</h1>
      </div>

      {/* ── Main split layout ─────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">

        {/* LEFT — Sidebar ─────────────────────────────────────────── */}
        <div
          className="w-full md:w-[360px] lg:w-[400px] shrink-0 flex flex-col bg-background border-e border-border/50 overflow-y-auto"
          style={{ maxHeight: "100%" }}
        >
          {/* Desktop header */}
          <div className="hidden md:block px-6 pt-8 pb-6 border-b border-border/40">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-widest">
                {t("locations_badge")}
              </span>
            </div>
            <h1 className="font-serif text-3xl mb-1">{t("locations_title")}</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("locations_subtitle")}
            </p>
          </div>

          {/* Branch cards */}
          <div className="flex-1 px-4 md:px-5 py-4 space-y-3">
            {branches.map((b, i) => {
              const isActive = b.id === active;
              return (
                <motion.button
                  key={b.id}
                  onClick={() => setActive(b.id)}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-start rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                    isActive
                      ? "border-primary shadow-md"
                      : "border-border/50 bg-card hover:border-primary/40"
                  }`}
                >
                  {/* Card header */}
                  <div
                    className={`flex items-center gap-3 px-4 py-3 ${
                      isActive ? "bg-primary/8" : "bg-card"
                    }`}
                  >
                    <span
                      className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors"
                      style={{
                        background: isActive ? "#C68B59" : "#fff",
                        color: isActive ? "#fff" : "#5C3A21",
                        border: isActive ? "none" : "1.5px solid #C68B59",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="font-serif text-base font-medium">
                      {t(`locations_branch_${b.id}_name`)}
                    </span>
                    {isActive && (
                      <span className="ms-auto text-[10px] font-medium text-primary uppercase tracking-wider">
                        {lang === "ar" ? "مفتوح" : lang === "fr" ? "Actif" : "Selected"}
                      </span>
                    )}
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 space-y-3 border-t border-border/30">
                          <div className="flex items-start gap-2.5 pt-2">
                            <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{addr(b)}</span>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            <div className="text-sm text-muted-foreground space-y-0.5">
                              <p>{weekdays(b)}</p>
                              <p>{weekends(b)}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <Phone className="h-4 w-4 text-primary shrink-0" />
                            <span className="text-sm text-muted-foreground" dir="ltr">{b.phone}</span>
                          </div>

                          <a
                            href={b.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className="mt-1 flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors w-fit"
                          >
                            <Navigation className="h-3.5 w-3.5" />
                            {t("locations_get_directions")}
                            <ExternalLink className="h-3 w-3 opacity-60" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Collapsed preview */}
                  {!isActive && (
                    <div className="px-4 pb-3">
                      <p className="text-xs text-muted-foreground truncate">{addr(b)}</p>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Footer note */}
          <div className="px-5 py-4 border-t border-border/30">
            <p className="text-xs text-muted-foreground text-center">
              {lang === "ar"
                ? "Riyadh, Saudi Arabia · الرياض"
                : lang === "fr"
                ? "Riyad, Arabie Saoudite"
                : "Riyadh, Saudi Arabia"}
            </p>
          </div>
        </div>

        {/* RIGHT — Map ─────────────────────────────────────────────── */}
        <div className="flex-1 relative" style={{ minHeight: 320 }}>
          <BranchMap active={active} onSelect={setActive} />

          {/* Floating branch info pill — shows on map when a branch is selected */}
          <div className="absolute bottom-6 start-1/2 -translate-x-1/2 z-[500] pointer-events-none hidden md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-background/95 backdrop-blur border border-border/60 rounded-2xl px-5 py-3 shadow-xl flex items-center gap-4 whitespace-nowrap"
              >
                <span
                  className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: "#C68B59" }}
                >
                  {active}
                </span>
                <div>
                  <p className="text-sm font-medium">{t(`locations_branch_${active}_name`)}</p>
                  <p className="text-xs text-muted-foreground">{addr(activeBranch)}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
