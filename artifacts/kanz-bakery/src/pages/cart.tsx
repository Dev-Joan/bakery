import { Link } from "wouter";
import { useCart } from "@/context/cart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { getItemImage } from "@/lib/category-images";
import { useLanguage } from "@/context/language";

const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const { t, lang } = useLanguage();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-background flex items-center justify-center py-20 px-4">
        <motion.div
          className="text-center max-w-md w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="mx-auto w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="font-serif text-3xl mb-4">{t('cart_empty')}</h2>
          <p className="text-muted-foreground mb-8">{t('cart_empty_desc')}</p>
          <Button asChild size="lg" className="rounded-full px-8 w-full sm:w-auto">
            <Link href="/menu">{t('cart_browse_menu')}</Link>
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-background pb-24">
      <div className="bg-card border-b border-border/50 py-10">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="font-serif text-4xl md:text-5xl">{t('cart_title')}</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Cart Items */}
          <motion.div
            className="w-full lg:w-2/3 space-y-5"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {items.map((item) => {
              const imageSrc = item.menuItem.imageUrl || getItemImage(item.menuItem.name, item.menuItem.categoryName);
              return (
                <motion.div
                  key={item.menuItem.id}
                  variants={fadeUp}
                  className="flex flex-col sm:flex-row gap-5 p-5 md:p-6 bg-card border border-border/50 rounded-3xl shadow-sm"
                >
                  {/* Image */}
                  <div className="w-full sm:w-28 aspect-square shrink-0 rounded-2xl overflow-hidden bg-muted self-start">
                    {imageSrc ? (
                      <img src={imageSrc} alt={item.menuItem.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-secondary/20">
                        <span className="font-serif italic text-muted-foreground/50 text-sm">Kanz</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <Link
                        href={`/menu/${item.menuItem.id}`}
                        className="font-serif text-lg md:text-xl font-medium hover:text-primary transition-colors"
                      >
                        {item.menuItem.name}
                      </Link>
                      <span className="font-medium text-lg shrink-0">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {item.specialInstructions && (
                      <p className="text-sm text-muted-foreground mb-4 italic bg-secondary/20 p-2 rounded-lg border border-border/40">
                        {item.specialInstructions}
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/40">
                      {/* Qty stepper */}
                      <div className="flex items-center gap-2 bg-background border border-border rounded-full p-1 shadow-sm">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full hover:bg-secondary"
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-6 text-center font-medium text-sm">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full hover:bg-secondary"
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
                        onClick={() => removeFromCart(item.menuItem.id)}
                      >
                        <Trash2 className="h-4 w-4 me-2" />
                        {t('cart_remove')}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Order Summary */}
          <motion.div
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, x: lang === 'ar' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="sticky top-28 bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-serif text-2xl mb-6">{t('cart_order_summary')}</h3>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('cart_subtotal')}</span>
                  <span className="font-medium">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="h-px w-full bg-border/60 mb-6" />

              <div className="flex justify-between items-end mb-8">
                <span className="font-medium">{t('cart_estimated_total')}</span>
                <span className="font-serif text-3xl font-medium text-foreground">${totalPrice.toFixed(2)}</span>
              </div>

              <Button asChild size="lg" className="w-full h-14 rounded-full text-lg shadow-md group">
                <Link href="/checkout">
                  {t('cart_checkout')}
                  <ArrowRight className={`ms-2 h-5 w-5 transition-transform ${lang === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </Link>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
