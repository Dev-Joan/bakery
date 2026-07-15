import { useLocation, Link } from "wouter";
import { useCart } from "@/context/cart";
import { useCreateOrder } from "@workspace/api-client-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Loader2, ArrowLeft, Calendar, User, MapPin } from "lucide-react";
import { OrderInputType } from "@workspace/api-client-react/src/generated/api.schemas";
import { motion } from "framer-motion";
import { getCategoryImage } from "@/lib/category-images";
import { useLanguage } from "@/context/language";

const orderSchema = z.object({
  type: z.enum(["bulk", "catering"]),
  customerName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  eventDate: z.string().min(1, "Event date is required"),
  guestCount: z.coerce.number().optional().nullable(),
  deliveryAddress: z.string().optional(),
  notes: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Order() {
  const [, setLocation] = useLocation();
  const { items, clearCart, totalPrice } = useCart();
  const createOrder = useCreateOrder();
  const { t, lang } = useLanguage();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      type: "bulk",
      customerName: "",
      email: "",
      phone: "",
      eventDate: "",
      guestCount: undefined,
      deliveryAddress: "",
      notes: "",
    },
  });

  const onSubmit = (values: OrderFormValues) => {
    if (items.length === 0) {
      toast.error("Your cart is empty. Please add items before placing an order.");
      return;
    }

    const orderItems = items.map(item => ({
      menuItemId: item.menuItem.id,
      quantity: item.quantity,
      specialInstructions: item.specialInstructions || undefined
    }));

    createOrder.mutate({
      data: {
        type: values.type as OrderInputType,
        customerName: values.customerName,
        email: values.email,
        phone: values.phone,
        eventDate: values.eventDate, 
        guestCount: values.guestCount || undefined,
        deliveryAddress: values.deliveryAddress || undefined,
        notes: values.notes || undefined,
        items: orderItems,
      }
    }, {
      onSuccess: (data) => {
        toast.success("Order request submitted successfully!");
        clearCart();
        setLocation(`/order/confirmation/${data.id}`);
      },
      onError: () => {
        toast.error("Failed to submit order. Please check your details and try again.");
      }
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-background flex flex-col items-center justify-center py-20 px-4 text-center">
        <h2 className="font-serif text-3xl mb-4">No Items Selected</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          Please add items to your cart before proceeding to checkout for catering or bulk orders.
        </p>
        <Button asChild size="lg" className="rounded-full px-8"><Link href="/menu">Return to Menu</Link></Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Top Header */}
      <div className="bg-card border-b border-border/50 py-10">
        <div className="container mx-auto px-4 md:px-6">
          <Link href="/cart" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-sm font-medium mb-6">
            <ArrowLeft className={`me-2 h-4 w-4 ${lang === 'ar' ? 'rotate-180' : ''}`} /> Back to Cart
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl">{t('order_title')}</h1>
          <p className="text-muted-foreground mt-2">{t('order_subtitle')}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Form Section */}
          <div className="w-full lg:w-2/3">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-10">
                  
                  {/* Order Type Section */}
                  <motion.div variants={fadeUp} className="bg-card p-6 md:p-8 rounded-3xl border border-border/50 shadow-sm">
                    <h3 className="font-serif text-2xl mb-6 flex items-center">
                      <span className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center text-sm me-3 font-sans">1</span>
                      Order Type
                    </h3>
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem className="space-y-4">
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="grid grid-cols-1 md:grid-cols-2 gap-4"
                            >
                              <FormItem className="flex items-center space-x-0 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="bulk" className="peer sr-only" />
                                </FormControl>
                                <FormLabel className="w-full font-normal cursor-pointer rounded-2xl border-2 border-border/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 p-6 hover:bg-secondary/30 transition-all">
                                  <div className="font-serif text-xl font-medium mb-2 text-foreground">{t('order_type_bulk')}</div>
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-0 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="catering" className="peer sr-only" />
                                </FormControl>
                                <FormLabel className="w-full font-normal cursor-pointer rounded-2xl border-2 border-border/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 p-6 hover:bg-secondary/30 transition-all">
                                  <div className="font-serif text-xl font-medium mb-2 text-foreground">{t('order_type_catering')}</div>
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  {/* Customer Details */}
                  <motion.div variants={fadeUp} className="bg-card p-6 md:p-8 rounded-3xl border border-border/50 shadow-sm">
                    <h3 className="font-serif text-2xl mb-6 flex items-center">
                      <span className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center text-sm me-3 font-sans">2</span>
                      Your Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="customerName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('order_name')}</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Jane Doe" className="ps-10 bg-background rounded-xl border-border/50" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('order_email')}</FormLabel>
                            <FormControl>
                              <Input placeholder="jane@example.com" type="email" className="bg-background rounded-xl border-border/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('order_phone')}</FormLabel>
                            <FormControl>
                              <Input placeholder="(555) 123-4567" type="tel" className="bg-background rounded-xl border-border/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </motion.div>

                  {/* Event Details */}
                  <motion.div variants={fadeUp} className="bg-card p-6 md:p-8 rounded-3xl border border-border/50 shadow-sm">
                    <h3 className="font-serif text-2xl mb-6 flex items-center">
                      <span className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center text-sm me-3 font-sans">3</span>
                      Event Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <FormField
                        control={form.control}
                        name="eventDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('order_date')}</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Calendar className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input type="date" className="ps-10 bg-background rounded-xl border-border/50" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="guestCount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('order_guests')}</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g. 50" min={1} className="bg-background rounded-xl border-border/50" {...field} value={field.value || ''} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="deliveryAddress"
                      render={({ field }) => (
                        <FormItem className="mb-6">
                          <FormLabel>{t('order_address')}</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute start-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Textarea placeholder="123 Main St, Suite 400..." className="ps-10 resize-none h-20 bg-background rounded-xl border-border/50" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('order_notes')}</FormLabel>
                          <FormControl>
                            <Textarea placeholder="..." className="resize-none h-24 bg-background rounded-xl border-border/50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </motion.div>

                  <motion.div variants={fadeUp} className="hidden lg:block">
                    <Button type="submit" size="lg" disabled={createOrder.isPending} className="w-full h-14 rounded-full text-lg shadow-md">
                      {createOrder.isPending && <Loader2 className="me-2 h-5 w-5 animate-spin" />}
                      {t('order_submit')}
                    </Button>
                  </motion.div>

                </motion.div>
              </form>
            </Form>
          </div>

          {/* Right Sidebar: Order Summary */}
          <motion.div 
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="sticky top-28 bg-card border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-serif text-2xl mb-6">Cart Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pe-2 custom-scrollbar">
                {items.map((item, idx) => {
                  const imageSrc = item.menuItem.imageUrl || getCategoryImage(item.menuItem.categoryName);
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="h-16 w-16 rounded-xl overflow-hidden bg-muted shrink-0">
                        {imageSrc && (
                          <img src={imageSrc} alt={item.menuItem.name} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="flex-grow">
                        <p className="font-medium text-sm leading-tight text-foreground">{item.menuItem.name}</p>
                        <p className="text-sm text-muted-foreground mt-1">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-medium text-sm shrink-0">
                        ${(item.menuItem.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="h-px w-full bg-border/60 mb-6"></div>
              
              <div className="flex justify-between items-end mb-8">
                <span className="font-medium">Estimated Total</span>
                <span className="font-serif text-3xl font-medium text-foreground">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="lg:hidden">
                <Button 
                  onClick={() => form.handleSubmit(onSubmit)()} 
                  size="lg" 
                  disabled={createOrder.isPending} 
                  className="w-full h-14 rounded-full text-lg shadow-md"
                >
                  {createOrder.isPending && <Loader2 className="me-2 h-5 w-5 animate-spin" />}
                  {t('order_submit')}
                </Button>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}