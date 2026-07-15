import { Link } from "wouter";
import { useCart } from "@/context/cart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-background flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
          <div className="mx-auto w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="font-serif text-3xl mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added any artisanal treats to your cart yet. Let's fix that!
          </p>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/menu">Browse the Menu</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-background pb-24">
      <div className="bg-card border-b border-border/50 py-10">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="font-serif text-4xl md:text-5xl">Your Cart</h1>
          <p className="text-muted-foreground mt-2">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 space-y-6">
            {items.map((item) => (
              <div key={item.menuItem.id} className="flex flex-col sm:flex-row gap-6 p-6 bg-card border border-border/50 rounded-3xl shadow-sm">
                
                {/* Item Image */}
                <div className="w-full sm:w-32 aspect-square shrink-0 rounded-2xl overflow-hidden bg-muted">
                  {item.menuItem.imageUrl ? (
                    <img src={item.menuItem.imageUrl} alt={item.menuItem.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-serif italic text-muted-foreground/50 text-sm">Kanz</span>
                    </div>
                  )}
                </div>

                {/* Item Details */}
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <Link href={`/menu/${item.menuItem.id}`} className="font-serif text-xl font-medium hover:text-primary transition-colors">
                      {item.menuItem.name}
                    </Link>
                    <span className="font-medium text-lg">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                  </div>
                  
                  {item.specialInstructions && (
                    <p className="text-sm text-muted-foreground mb-4 italic bg-secondary/20 p-2 rounded-lg border border-border/40">
                      Note: {item.specialInstructions}
                    </p>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/40">
                    <div className="flex items-center gap-3 bg-background border border-border rounded-full p-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full hover:bg-secondary"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center font-medium text-sm">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full hover:bg-secondary"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => removeFromCart(item.menuItem.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-28 bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-serif text-2xl mb-6">Order Summary</h3>
              
              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="h-px w-full bg-border/60 mb-6"></div>
              
              <div className="flex justify-between items-end mb-8">
                <span className="font-medium">Estimated Total</span>
                <span className="font-serif text-3xl font-medium text-foreground">${totalPrice.toFixed(2)}</span>
              </div>

              <Button asChild size="lg" className="w-full h-14 rounded-full text-lg shadow-md group">
                <Link href="/order">
                  Proceed to Checkout
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <p className="text-center text-xs text-muted-foreground mt-4">
                You will be redirected to fill out your details.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
