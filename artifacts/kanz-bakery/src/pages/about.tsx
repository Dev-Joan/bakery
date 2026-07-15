import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import aboutImg from "@assets/generated_images/about.jpg";
import { Clock, MapPin, Phone } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border/50 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl mb-6">Our Story</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Kanz Bakery began with a simple belief: that bread, crafted with patience and purpose, has the power to bring a community together.
          </p>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-lg border border-border/50">
                <img 
                  src={aboutImg} 
                  alt="Baker dusting flour on artisan bread" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2rem]"></div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-8">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">Time, Flour, & Water</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  We don't rush the process. Our sourdough starter, nurtured daily for over a decade, gives our loaves their distinctive depth of flavor. Every piece of pastry that leaves our kitchen is the result of a 48-hour journey of mixing, resting, folding, and baking.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We partner with regional grain farmers and millers to bring you bread that honors the earth it comes from. Our butter is cultured and churned locally, ensuring our croissants shatter perfectly on the first bite.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-border/50">
                <div>
                  <h3 className="font-serif text-xl mb-3 text-primary">Our Values</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Uncompromising Ingredients</li>
                    <li>• Heritage Techniques</li>
                    <li>• Community Connection</li>
                    <li>• Mindful Sourcing</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-3 text-primary">The Team</h3>
                  <p className="text-muted-foreground">
                    Led by Master Baker Elias Kanz, our team of artisans start their day at 3:00 AM, bringing warmth and light to the neighborhood before the sun even rises.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="bg-foreground text-background py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-background">Visit the Bakery</h2>
            <p className="text-background/80 text-lg">
              Follow the scent of toasted butter and caramelized crust. We’re located in the heart of the historic district.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10">
              <MapPin className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">Location</h3>
              <p className="text-background/70">123 Baker Street<br/>San Francisco, CA 94102</p>
            </div>
            
            <div className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10">
              <Clock className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">Hours</h3>
              <p className="text-background/70 mb-1">Mon - Fri: 7am - 6pm</p>
              <p className="text-background/70">Sat - Sun: 8am - 4pm</p>
            </div>
            
            <div className="flex flex-col items-center p-8 bg-background/5 rounded-3xl border border-background/10">
              <Phone className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-serif text-xl mb-2 text-background">Contact</h3>
              <p className="text-background/70 mb-1">(555) 123-4567</p>
              <p className="text-background/70">hello@kanzbakery.com</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Button asChild size="lg" className="rounded-full h-14 px-8">
              <Link href="/menu">See What's Baking</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
