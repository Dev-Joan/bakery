import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-8xl text-primary/20 font-bold mb-4">404</h1>
        <h2 className="font-serif text-3xl text-foreground mb-4">Fresh out of the oven!</h2>
        <p className="text-muted-foreground mb-8">
          It looks like the page you are looking for has been snatched up or moved. Let's get you back to the fresh pastries.
        </p>
        <Button asChild size="lg" className="rounded-full shadow-md">
          <Link href="/">
            <Home className="mr-2 h-5 w-5" />
            Back to Bakery
          </Link>
        </Button>
      </div>
    </div>
  );
}
