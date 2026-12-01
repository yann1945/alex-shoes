import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BrandStrip from '@/components/BrandStrip';
import Why from '@/components/Why';
import Timeline from '@/components/Timeline';
import Products from '@/components/Products';
import Support from '@/components/Support';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import QuickView from '@/components/QuickView';
import CartDrawer from '@/components/CartDrawer';
import CheckoutModal from '@/components/CheckoutModal';
import SmoothScroll from '@/components/SmoothScroll';

export default function Home() {
  return (
    <div className="grain page-in min-h-screen">
      <SmoothScroll />
      <div id="scroll-progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <BrandStrip />
        <Why />
        <Timeline />
        <Products />
        <Support />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
      <QuickView />
      <CartDrawer />
      <CheckoutModal />
    </div>
  );
}
