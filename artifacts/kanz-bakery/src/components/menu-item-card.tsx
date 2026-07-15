import { MenuItem } from "@workspace/api-client-react/src/generated/api.schemas";
import { Link } from "wouter";
import { Button } from "./ui/button";
import { useCart } from "@/context/cart";
import { Badge } from "./ui/badge";
import { Star, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, 1);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <Link href={`/menu/${item.id}`}>
      <div className="group flex flex-col h-full rounded-2xl border border-border/40 bg-card overflow-hidden hover-elevate transition-all duration-300 hover:border-primary/30 cursor-pointer">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {item.imageUrl ? (
            <img 
              src={item.imageUrl} 
              alt={item.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/30 text-muted-foreground">
              <span className="font-serif italic opacity-50">Kanz</span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {item.isFeatured && (
              <Badge className="bg-primary/90 hover:bg-primary text-white border-none shadow-sm backdrop-blur-sm">Featured</Badge>
            )}
            {!item.isAvailable && (
              <Badge variant="secondary" className="bg-background/90 text-foreground border-none shadow-sm backdrop-blur-sm">Sold Out</Badge>
            )}
          </div>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-4">
            <h3 className="font-serif text-xl font-medium line-clamp-1 group-hover:text-primary transition-colors">{item.name}</h3>
            <span className="font-medium text-lg whitespace-nowrap">${item.price.toFixed(2)}</span>
          </div>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow">
            {item.description || "A delicious artisanal treat."}
          </p>
          
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
            <div className="flex items-center text-sm">
              {item.averageRating ? (
                <>
                  <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                  <span className="font-medium mr-1">{item.averageRating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({item.ratingCount})</span>
                </>
              ) : (
                <span className="text-muted-foreground text-sm italic">New</span>
              )}
            </div>
            
            <Button 
              onClick={handleAddToCart}
              disabled={!item.isAvailable}
              size="sm"
              className="rounded-full px-4 h-9 shadow-sm"
              variant="secondary"
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
