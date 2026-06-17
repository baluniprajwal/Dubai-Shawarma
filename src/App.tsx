import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BookTablePage from './pages/BookTablePage';
import ItemDetailPage from './pages/ItemDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartProvider } from './context/CartContext';
import { RestaurantProvider } from './context/RestaurantContext';
import ScrollToTop from './components/ScrollToTop';

import CartDrawer from './components/CartDrawer';
import RestaurantSelectorModal from './components/RestaurantSelectorModal';

// Register standard GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function LenisScrollManager() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const checkScrollLock = () => {
      const isLocked = document.body.style.overflow === 'hidden' || 
                       document.documentElement.style.overflow === 'hidden' ||
                       document.body.classList.contains('overflow-hidden');
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    // Check on initial mount/toggle
    checkScrollLock();

    // Observe local changes to body styling
    const observer = new MutationObserver(() => {
      checkScrollLock();
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });

    return () => {
      observer.disconnect();
      lenis.start();
    };
  }, [lenis]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <RestaurantProvider>
          <ReactLenis root options={{ autoRaf: false }}>
            <LenisScrollManager />
            <ScrollToTop />
            <div className="noise" />
            <div className="bg-[#faf8f0] text-dark min-h-screen selection:bg-accent selection:text-black">
              <Navbar />
              <CartDrawer />
              <RestaurantSelectorModal />
              <main>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/book" element={<BookTablePage />} />
                  <Route path="/item/:id" element={<ItemDetailPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </ReactLenis>
        </RestaurantProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
