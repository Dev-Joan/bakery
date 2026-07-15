import { useParams, Link } from "wouter";
import { useGetMenuItem, useGetMenuItemRatings, useCreateRating, getGetMenuItemRatingsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { Star, Minus, Plus, ShoppingBag, ArrowLeft, Loader2, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";

const ratingSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  reviewerName: z.string().min(2, "Name is required"),
  comment: z.string().optional(),
});

type RatingFormValues = z.infer<typeof ratingSchema>;

export default function ItemDetail() {
  const params = useParams<{ id: string }>();
  const itemId = Number(params.id);
  const queryClient = useQueryClient();
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");

  const { data: item, isLoading: isItemLoading } = useGetMenuItem(itemId, { 
    query: { enabled: !!itemId } 
  });
  
  const { data: ratings, isLoading: isRatingsLoading } = useGetMenuItemRatings(itemId, { 
    query: { enabled: !!itemId } 
  });

  const createRating = useCreateRating();

  const form = useForm<RatingFormValues>({
    resolver: zodResolver(ratingSchema),
    defaultValues: {
      rating: 5,
      reviewerName: "",
      comment: "",
    },
  });

  const handleAddToCart = () => {
    if (!item) return;
    addToCart(item, quantity, specialInstructions);
    toast.success(`Added ${quantity} ${item.name} to cart`);
    setQuantity(1);
    setSpecialInstructions("");
  };

  const onSubmitRating = (values: RatingFormValues) => {
    createRating.mutate({
      data: {
        menuItemId: itemId,
        rating: values.rating,
        reviewerName: values.reviewerName,
        comment: values.comment,
      }
    }, {
      onSuccess: (newRating) => {
        toast.success("Thank you for your rating!");
        form.reset();
        // Update cache
        queryClient.setQueryData(getGetMenuItemRatingsQueryKey(itemId), (old: any) => 
          old ? [newRating, ...old] : [newRating]
        );
      },
      onError: () => {
        toast.error("Failed to submit rating. Please try again.");
      }
    });
  };

  if (isItemLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        <Skeleton className="w-full md:w-1/2 aspect-square rounded-3xl" />
        <div className="w-full md:w-1/2 space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="font-serif text-3xl mb-4">Item not found</h2>
        <Button asChild variant="outline"><Link href="/menu">Return to Menu</Link></Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Top Bar Navigation */}
      <div className="border-b border-border/50 bg-card">
        <div className="container mx-auto px-4 py-4">
          <Link href="/menu" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Menu
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Image Section */}
          <div className="w-full lg:w-1/2">
            <div className="sticky top-28 rounded-[2rem] overflow-hidden border border-border/40 shadow-sm bg-card aspect-square">
              {item.imageUrl ? (
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary/20">
                  <span className="font-serif text-2xl text-muted-foreground/50 italic">Kanz Bakery</span>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {item.categoryName && (
                  <Badge variant="outline" className="text-muted-foreground uppercase tracking-widest text-[10px]">{item.categoryName}</Badge>
                )}
                {item.isFeatured && (
                  <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-none shadow-none">Featured</Badge>
                )}
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 leading-tight">{item.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-medium text-foreground">${item.price.toFixed(2)}</span>
                
                {item.averageRating && item.averageRating > 0 ? (
                  <div className="flex items-center bg-secondary/40 px-3 py-1.5 rounded-full">
                    <Star className="h-4 w-4 fill-primary text-primary mr-1.5" />
                    <span className="font-medium">{item.averageRating.toFixed(1)}</span>
                    <span className="text-muted-foreground ml-1.5 text-sm">({item.ratingCount} reviews)</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm italic">No ratings yet</span>
                )}
              </div>
              
              <div className="h-px w-full bg-border/50 my-8"></div>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {item.description || "A handcrafted artisan treat, baked fresh daily with carefully sourced ingredients and traditional methods."}
              </p>
            </div>

            {/* Ordering Controls */}
            <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm mb-12">
              {!item.isAvailable ? (
                <div className="text-center py-4">
                  <p className="text-lg font-medium text-destructive mb-2">Currently Sold Out</p>
                  <p className="text-muted-foreground text-sm">We're baking more! Check back tomorrow morning.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">Quantity</span>
                    <div className="flex items-center gap-4 bg-background border border-border rounded-full p-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full hover:bg-secondary"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-medium text-lg">{quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full hover:bg-secondary"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <FormLabel className="text-foreground">Special Instructions (Optional)</FormLabel>
                    <Textarea 
                      placeholder="E.g., warm it up, extra butter on the side..."
                      className="resize-none bg-background rounded-xl border-border/50 focus-visible:ring-primary/50"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                    />
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full h-14 rounded-full text-lg shadow-md hover:shadow-lg transition-all"
                    onClick={handleAddToCart}
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart • ${(item.price * quantity).toFixed(2)}
                  </Button>
                </div>
              )}
            </div>

            {/* Ratings & Reviews */}
            <div className="mt-8">
              <h3 className="font-serif text-2xl mb-8 flex items-center">
                <MessageSquare className="mr-3 h-5 w-5 text-primary" />
                Customer Reviews
              </h3>

              {/* Add Rating Form */}
              <div className="bg-secondary/20 rounded-2xl p-6 mb-10 border border-border/40">
                <h4 className="font-medium mb-4">Leave a Review</h4>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmitRating)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="reviewerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" className="bg-background" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="rating"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Rating (1-5)</FormLabel>
                            <FormControl>
                              <div className="flex items-center h-11 px-3 bg-background border border-input rounded-md gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => field.onChange(star)}
                                    className="focus:outline-none focus-visible:ring-1 ring-primary rounded-sm"
                                  >
                                    <Star 
                                      className={`h-6 w-6 transition-colors ${star <= field.value ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`} 
                                    />
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="comment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Comment (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="What did you think?" className="bg-background resize-none h-24" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      disabled={createRating.isPending}
                      className="rounded-full px-8"
                    >
                      {createRating.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Submit Review
                    </Button>
                  </form>
                </Form>
              </div>

              {/* Ratings List */}
              <div className="space-y-6">
                {isRatingsLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="border-b border-border/40 pb-6">
                      <Skeleton className="h-4 w-32 mb-2" />
                      <Skeleton className="h-4 w-full mb-1" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  ))
                ) : ratings?.length ? (
                  ratings.map((rating) => (
                    <div key={rating.id} className="border-b border-border/40 pb-6 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground">{rating.reviewerName || "Anonymous"}</span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(rating.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex items-center mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3.5 w-3.5 ${i < rating.rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`} 
                          />
                        ))}
                      </div>
                      {rating.comment && (
                        <p className="text-muted-foreground text-sm leading-relaxed">{rating.comment}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground italic text-center py-8">No reviews yet. Be the first!</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
