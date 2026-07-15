import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { useLanguage } from "@/context/language";
import { CheckCircle2, Home, ShoppingBag } from "lucide-react";

export default function CheckoutSuccess() {
  const { clearCart } = useCart();
  const { t } = useLanguage();

  // Clear cart once on success
  useEffect(() => { clearCart(); }, []);

  return (
    <div className="min-h-[80vh] bg-background flex items-center justify-center py-20 px-4">
      <motion.div
        className="text-center max-w-md w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Animated check circle */}
        <motion.div
          className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        >
          <CheckCircle2 className="h-12 w-12 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
        >
          <h1 className="font-serif text-4xl md:text-5xl mb-4">{t("checkout_success_title")}</h1>
          <p className="text-muted-foreground text-lg mb-2">{t("checkout_success_subtitle")}</p>
          <p className="text-sm text-muted-foreground mb-10">{t("checkout_success_desc")}</p>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-border/60" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Kanz Bakery</span>
            <div className="flex-1 h-px bg-border/60" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/">
                <Home className="h-4 w-4 me-2" />
                {t("checkout_success_home")}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8">
              <Link href="/menu">
                <ShoppingBag className="h-4 w-4 me-2" />
                {t("checkout_success_shop_more")}
              </Link>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
