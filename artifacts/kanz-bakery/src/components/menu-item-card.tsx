import { MenuItem } from "@workspace/api-client-react/src/generated/api.schemas";
import { Link } from "wouter";
import { Button } from "./ui/button";
import { useCart } from "@/context/cart";
import { Badge } from "./ui/badge";
import { Star, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { getItemImage } from "@/lib/category-images";
import { useLanguage } from "@/context/language";
import { motion } from "framer-motion";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, 1);
    toast.success(`${item.name} added to cart`);
  };

  // Prefer the API-provided image, then keyword-matched per-item image, then category fallback
  const imageSrc = item.imageUrl || getItemImage(item.name, item.categoryName);

  return (
    <Link href={`/menu/${item.id}`}>
      <motion.div
        className="group flex flex-col h-full rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-md cursor-pointer"
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={item.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/20 text-muted-foreground">
              <span className="font-serif italic opacity-50">Kanz Bakery</span>
            </div>
          )}
          <div className="absolute top-3 start-3 flex flex-col gap-2">
            {item.isFeatured && (
              <Badge className="bg-primary/90 hover:bg-primary text-primary-foreground border-none shadow-sm backdrop-blur-sm">
                {t('menu_featured')}
              </Badge>
            )}
            {!item.isAvailable && (
              <Badge variant="secondary" className="bg-background/90 text-foreground border-none shadow-sm backdrop-blur-sm">
                {t('menu_sold_out')}
              </Badge>
            )}
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-4">
            <h3 className="font-serif text-xl font-medium line-clamp-1 group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <span className="font-medium text-lg whitespace-nowrap">${item.price.toFixed(2)}</span>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow">
            {item.description || "A delicious artisanal treat."}
          </p>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
            <div className="flex items-center text-sm">
              {item.averageRating ? (
                <>
                  <Star className="h-4 w-4 fill-primary text-primary me-1" />
                  <span className="font-medium me-1">{item.averageRating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({item.ratingCount})</span>
                </>
              ) : (
                <span className="text-muted-foreground text-sm italic">{t('menu_new')}</span>
              )}
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={!item.isAvailable}
              size="sm"
              className="rounded-full px-4 h-9 shadow-sm"
              variant="secondary"
            >
              <ShoppingBag className="h-4 w-4 me-2" />
              {t('menu_add')}
            </Button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
