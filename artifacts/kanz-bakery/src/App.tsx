import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Toaster } from '@/components/ui/sonner';
import { CartProvider } from '@/context/cart';
import { LanguageProvider } from '@/context/language';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ScrollToTop } from '@/components/scroll-to-top';

import Home from '@/pages/home';
import Menu from '@/pages/menu';
import ItemDetail from '@/pages/item-detail';
import Cart from '@/pages/cart';
import Checkout from '@/pages/checkout';
import CheckoutSuccess from '@/pages/checkout-success';
import Order from '@/pages/order';
import OrderConfirmation from '@/pages/order-confirmation';
import About from '@/pages/about';
import Locations from '@/pages/locations';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/"                          component={Home} />
          <Route path="/menu"                      component={Menu} />
          <Route path="/menu/:id"                  component={ItemDetail} />
          <Route path="/cart"                      component={Cart} />
          <Route path="/checkout"                  component={Checkout} />
          <Route path="/checkout/success"          component={CheckoutSuccess} />
          <Route path="/order"                     component={Order} />
          <Route path="/order/confirmation/:id"    component={OrderConfirmation} />
          <Route path="/about"                     component={About} />
          <Route path="/locations"                 component={Locations} />
          <Route                                   component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <ScrollToTop />
            <Router />
          </WouterRouter>
          <Toaster position="bottom-right" />
        </CartProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
}

export default App;
