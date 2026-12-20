import { useCallback, useEffect, useRef, useState } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/locomotive-scroll.css';
import { Benefits } from './components/Benefits';
import { CartDrawer } from './components/CartDrawer';
import { Flavors } from './components/Flavors';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal, type ModalContent } from './components/InfoModal';
import { InstaSection } from './components/InstaSection';
import { PressSection } from './components/PressSection';
import { ProductModal } from './components/ProductModal';
import { StorySection } from './components/StorySection';
import { SubscriptionModal } from './components/SubscriptionModal';
import { SubscriptionSection } from './components/SubscriptionSection';
import type { FlavorId, PackSize, SubscriptionCadence } from './data/catalog';
import {
  addToCart,
  calculateItemCount,
  createProductCartItem,
  createSubscriptionCartItem,
  removeFromCart,
  updateCartQuantity,
  type BoxMix,
  type CartItem,
} from './utils/storeLogic';

const CART_STORAGE_KEY = 'rogue_rosy_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [activeFlavor, setActiveFlavor] = useState<FlavorId | null>(null);
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const locomotiveRef = useRef<LocomotiveScroll | null>(null);
  const isOverlayOpen =
    menuOpen || cartOpen || subscribeOpen || activeFlavor !== null || modalContent !== null;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroEl = document.getElementById('Hero');

    const scroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
      },
      scrollCallback: ({ scroll: currentScroll }) => {
        if (!heroEl || prefersReducedMotion) return;
        const vh = Math.max(window.innerHeight || 900, 1);
        const progress = Math.min(1, Math.max(0, currentScroll / vh));
        heroEl.style.setProperty('--hero-progress', progress.toFixed(4));
      },
    });

    locomotiveRef.current = scroll;
    return () => {
      scroll.destroy();
      locomotiveRef.current = null;
    };
  }, []);

  useEffect(() => {
    const scroll = locomotiveRef.current;
    if (!scroll) return;
    if (isOverlayOpen) {
      scroll.stop();
    } else {
      scroll.start();
    }
  }, [isOverlayOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const scroll = locomotiveRef.current;
    if (scroll) {
      scroll.scrollTo(target, { duration: 1.1, force: true });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    const scroll = locomotiveRef.current;
    if (scroll) {
      scroll.scrollTo(0, { duration: 1.1, force: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddProduct = (flavorId: FlavorId, packSize: PackSize) => {
    const item = createProductCartItem(flavorId, packSize);
    setCartItems((prev) => addToCart(prev, item));
    setActiveFlavor(null);
    setCartOpen(true);
  };

  const handleAddSubscription = (cadence: SubscriptionCadence, mix: BoxMix) => {
    const item = createSubscriptionCartItem(cadence, mix);
    setCartItems((prev) => addToCart(prev, item));
    setSubscribeOpen(false);
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#e01a1a] text-white relative">
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onCloseMenu={() => setMenuOpen(false)}
        cartCount={calculateItemCount(cartItems)}
        onOpenCart={() => {
          setMenuOpen(false);
          setCartOpen(true);
        }}
        onNavigateSection={scrollToSection}
        onScrollToTop={scrollToTop}
        onOpenContact={() => setModalContent({ kind: 'contact' })}
        onOpenSocialInfo={(network) => setModalContent({ kind: 'social', network })}
        onSelectFlavor={(flavorId) => setActiveFlavor(flavorId)}
      />

      <main>
        <Hero
          onShopNow={() => scrollToSection('Products')}
          onSelectFlavor={(flavorId) => setActiveFlavor(flavorId)}
        />

        <Benefits />

        <Flavors
          onSelectFlavor={(flavorId) => setActiveFlavor(flavorId)}
          onOpenShopAll={() => setActiveFlavor('blood-orange')}
        />

        <PressSection
          onSelectPress={(item) => setModalContent({ kind: 'press', item })}
        />

        <SubscriptionSection onOpenSubscribe={() => setSubscribeOpen(true)} />

        <StorySection />

        <InstaSection
          onOpenInstagram={() => setModalContent({ kind: 'social', network: 'Instagram' })}
        />
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onScrollToTop={scrollToTop}
        onOpenShopAll={() => setActiveFlavor('blood-orange')}
        onOpenSubscribe={() => setSubscribeOpen(true)}
        onOpenInfo={(topicId) => setModalContent({ kind: 'info', topicId })}
      />

      <ProductModal
        flavorId={activeFlavor}
        onChangeFlavor={setActiveFlavor}
        onClose={() => setActiveFlavor(null)}
        onAddToCart={handleAddProduct}
      />

      <SubscriptionModal
        open={subscribeOpen}
        onClose={() => setSubscribeOpen(false)}
        onAddSubscription={handleAddSubscription}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={(key, delta) => setCartItems((prev) => updateCartQuantity(prev, key, delta))}
        onRemoveItem={(key) => setCartItems((prev) => removeFromCart(prev, key))}
        onClearCart={() => setCartItems([])}
        onBrowseFlavors={() => setActiveFlavor('blood-orange')}
      />

      <InfoModal content={modalContent} onClose={() => setModalContent(null)} />
    </div>
  );
}

export default App;
