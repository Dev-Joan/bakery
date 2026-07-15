import { useParams, Link } from "wouter";
import { useGetOrder } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, MapPin, Mail, Phone, Users, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/language";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
};

export default function OrderConfirmation() {
  const params = useParams<{ id: string }>();
  const orderId = Number(params.id);
  const { t } = useLanguage();

  const { data: order, isLoading, isError } = useGetOrder(orderId, {
    query: { enabled: !!orderId }
  });

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-full max-w-2xl p-6">
          <Skeleton className="h-20 w-20 rounded-full mx-auto mb-6" />
          <Skeleton className="h-8 w-64 mx-auto mb-12" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-serif text-3xl mb-4 text-destructive">Order Not Found</h2>
        <p className="text-muted-foreground mb-8">We couldn't find the details for this order.</p>
        <Button asChild className="rounded-full px-8"><Link href="/">Return Home</Link></Button>
      </div>
    );
  }

  const formattedDate = new Date(order.eventDate).toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <motion.div 
        className="container mx-auto max-w-3xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        
        <motion.div variants={fadeUp} className="text-center mb-12">
          <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-primary/10 text-primary mb-6">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">{t('confirm_title')}</h1>
          <p className="text-lg text-muted-foreground max-w-lg mx-auto">
            {t('confirm_subtitle')}
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="bg-card border border-border/50 rounded-3xl shadow-sm overflow-hidden mb-8">
          <div className="bg-secondary/30 border-b border-border/50 px-6 py-4 flex justify-between items-center flex-wrap gap-4">
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-1">{t('confirm_order_id')}</p>
              <p className="font-mono text-lg text-foreground">#{order.id.toString().padStart(6, '0')}</p>
            </div>
            <div>
              <div className="inline-flex items-center rounded-full bg-primary/10 text-primary px-3 py-1 text-sm font-medium capitalize">
                {order.status}
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/40 pb-2">Event Details</h3>
                <div className="flex gap-3 text-foreground">
                  <Calendar className="h-5 w-5 text-primary shrink-0" />
                  <span>{formattedDate}</span>
                </div>
                {order.guestCount && (
                  <div className="flex gap-3 text-foreground">
                    <Users className="h-5 w-5 text-primary shrink-0" />
                    <span>{order.guestCount} Guests expected</span>
                  </div>
                )}
                {order.deliveryAddress ? (
                  <div className="flex gap-3 text-foreground">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="leading-tight">{order.deliveryAddress}</span>
                  </div>
                ) : (
                  <div className="flex gap-3 text-foreground">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>In-store Pickup</span>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/40 pb-2">Contact Info</h3>
                <div className="flex gap-3 text-foreground">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <span>{order.email}</span>
                </div>
                <div className="flex gap-3 text-foreground">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span>{order.phone}</span>
                </div>
              </div>
            </div>

            {order.notes && (
              <div className="space-y-3 bg-secondary/10 p-4 rounded-2xl border border-border/30">
                <div className="flex items-center gap-2 text-foreground font-medium">
                  <FileText className="h-4 w-4 text-primary" />
                  Notes & Instructions
                </div>
                <p className="text-muted-foreground text-sm italic">{order.notes}</p>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/40 pb-2">Requested Items</h3>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start py-2 border-b border-border/20 last:border-0">
                    <div className="flex gap-3">
                      <span className="font-medium text-foreground">{item.quantity}x</span>
                      <div>
                        <span className="text-foreground">{item.menuItemName || `Item #${item.menuItemId}`}</span>
                        {item.specialInstructions && (
                          <p className="text-xs text-muted-foreground mt-1">Note: {item.specialInstructions}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="text-center space-x-4">
          <Button asChild variant="outline" className="rounded-full h-12 px-8 bg-background border-border shadow-sm">
            <Link href="/">{t('confirm_back_home')}</Link>
          </Button>
        </motion.div>

      </motion.div>
    </div>
  );
}