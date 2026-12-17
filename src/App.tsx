import React, { useEffect, useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import {
  BRAND_CONFIG,
  CUSTOMER_REVIEWS,
  MENU_PRODUCTS,
  SPECIAL_OFFERS,
  type CustomerReview,
  type MenuProduct,
  type ModelKey,
  type SpecialOffer,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FoodShowcase3D } from './components/FoodShowcase3D';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { OffersSection } from './components/OffersSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

const CafexAppContent: React.FC = () => {
  const [products, setProducts] = useState<MenuProduct[]>(MENU_PRODUCTS);
  const [offers, setOffers] = useState<SpecialOffer[]>(SPECIAL_OFFERS);
  const [reviews, setReviews] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);
  const [currencySymbol, setCurrencySymbol] = useState<string>(BRAND_CONFIG.currencySymbol);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedModelKey, setSelectedModelKey] = useState<ModelKey>('sandwich');

  const { addItem, openCart } = useCart();

  // Hydrate catalog from backend API if available
  useEffect(() => {
    let cancelled = false;
    fetch('/api/catalog')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || cancelled) return;
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
        if (Array.isArray(data.offers) && data.offers.length > 0) {
          setOffers(data.offers);
        }
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
        if (data.brand?.currencySymbol) {
          setCurrencySymbol(data.brand.currencySymbol);
        }
      })
      .catch(() => {
        // Fallback to centralized local catalog seamlessly
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Active nav indicator scroll spy
  useEffect(() => {
    const ids = ['home', 'about', 'menu', 'gallery', 'contact'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleInspect3D = (modelKey: ModelKey) => {
    setSelectedModelKey(modelKey);
    scrollToSection('showcase-3d');
  };

  const handleAddLinkedProduct = (productId: string) => {
    const found = products.find((p) => p.id === productId);
    if (!found) return;
    addItem({
      id: found.id,
      name: found.name,
      price: found.price,
      image: found.image,
      category: found.category,
    });
    openCart();
  };

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#282421]">
      <Navbar activeSection={activeSection} onOrderNow={() => scrollToSection('menu')} />

      <main>
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onOrderNow={openCart}
        />

        <FoodShowcase3D
          selectedModelKey={selectedModelKey}
          onSelectModelKey={setSelectedModelKey}
          onAddLinkedProduct={handleAddLinkedProduct}
        />

        <AboutSection />

        <MenuSection
          products={products}
          currencySymbol={currencySymbol}
          onInspect3D={handleInspect3D}
        />

        <OffersSection offers={offers} currencySymbol={currencySymbol} />

        <GallerySection />

        <ReviewsSection reviews={reviews} />

        <ContactSection />
      </main>

      <Footer />

      <CartDrawer currencySymbol={currencySymbol} />
    </div>
  );
};

export function App() {
  return (
    <CartProvider>
      <CafexAppContent />
    </CartProvider>
  );
}

export default App;
