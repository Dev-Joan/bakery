import { useState } from "react";
import { useCart } from "@/context/cart";
import { useLanguage } from "@/context/language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, ShoppingBag, Lock, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { getItemImage } from "@/lib/category-images";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { t, lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-background flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
          <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-serif text-3xl mb-4">{t("cart_empty")}</h2>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/menu">{t("cart_browse_menu")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  const orderRef = `kanz-${Date.now()}`;

  async function handlePay() {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`${BASE}/api/whop/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalAmount: parseFloat(totalPrice.toFixed(2)),
          customerName: name || undefined,
          customerEmail: email || undefined,
          orderRef,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.purchase_url) {
        setError(data.error ?? t("checkout_error_generic"));
        setLoading(false);
        return;
      }
      // Redirect to Whop hosted checkout
      window.location.href = data.purchase_url;
    } catch {
      setError(t("checkout_error_generic"));
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] bg-background pb-24">
      {/* Page header */}
      <div className="bg-card border-b border-border/50 py-10">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-xs uppercase tracking-widest text-primary mb-2 font-medium">{t("checkout_badge")}</p>
          <h1 className="font-serif text-4xl md:text-5xl">{t("checkout_title")}</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Left — contact + pay */}
          <motion.div
            className="w-full lg:w-3/5 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Contact info */}
            <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-xl mb-6 flex items-center gap-2">
                {t("checkout_contact_title")}
              </h2>
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="name">{t("checkout_name")}</Label>
                  <Input
                    id="name"
                    placeholder={t("checkout_name_placeholder")}
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="rounded-xl h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">{t("checkout_email")}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("checkout_email_placeholder")}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="rounded-xl h-11"
                  />
                </div>
              </div>
            </div>

            {/* Payment notice */}
            <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-xl mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                {t("checkout_payment_title")}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {t("checkout_payment_desc")}
              </p>

              {error && (
                <div className="bg-destructive/10 text-destructive text-sm rounded-xl p-3 mb-4 border border-destructive/20">
                  {error}
                </div>
              )}

              <Button
                size="lg"
                className="w-full h-14 rounded-full text-lg shadow-md group"
                onClick={handlePay}
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    {t("checkout_redirecting")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    {t("checkout_pay_now")} — ${totalPrice.toFixed(2)}
                    <ArrowRight className={`h-5 w-5 transition-transform ${lang === "ar" ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
                  </span>
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                <Lock className="h-3 w-3" />
                {t("checkout_secure_note")}
              </p>
            </div>
          </motion.div>

          {/* Right — order summary */}
          <motion.div
            className="w-full lg:w-2/5"
            initial={{ opacity: 0, x: lang === "ar" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <div className="sticky top-28 bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-serif text-xl mb-5">{t("cart_order_summary")}</h3>

              <div className="space-y-4 mb-6">
                {items.map(item => {
                  const img = item.menuItem.imageUrl || getItemImage(item.menuItem.name, item.menuItem.categoryName);
                  return (
                    <div key={item.menuItem.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-muted shrink-0">
                        {img ? (
                          <img src={img} alt={item.menuItem.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-secondary/20" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.menuItem.name}</p>
                        <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium shrink-0">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="h-px bg-border/60 mb-4" />

              <div className="flex justify-between items-center mb-2 text-sm">
                <span className="text-muted-foreground">{t("cart_subtotal")}</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-6 text-sm">
                <span className="text-muted-foreground">{t("checkout_delivery")}</span>
                <span className="text-primary font-medium">{t("checkout_delivery_free")}</span>
              </div>

              <div className="h-px bg-border/60 mb-4" />

              <div className="flex justify-between items-end">
                <span className="font-medium">{t("cart_estimated_total")}</span>
                <span className="font-serif text-3xl">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
