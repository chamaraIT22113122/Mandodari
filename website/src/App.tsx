import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, Product, CollectionSlug, STORE_INFO } from './data/catalog';
import {
  updateHomeSeo,
  updateCollectionSeo,
  updateProductSeo,
  updateStaticPageSeo,
} from './utils/seo';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { CollectionPanels } from './components/CollectionPanels';
import { FeaturedProducts } from './components/FeaturedProducts';
import { EditorialStorySections } from './components/EditorialStorySections';
import { GiftBoxBuilder } from './components/GiftBoxBuilder';
import { LuxuryExperienceChrome } from './components/LuxuryExperienceChrome';
import { GallerySocialNewsletterFooter } from './components/GallerySocialNewsletterFooter';
import { CollectionView } from './components/CollectionView';
import { ProductDetailView } from './components/ProductDetailView';
import { OurStoryPage } from './components/OurStoryPage';
import { ContactPage } from './components/ContactPage';
import {
  ReviewsAndPressSection,
  INITIAL_REVIEWS,
  CustomerReview,
} from './components/ReviewsAndPressSection';
import { HiddenAdminPanel } from './components/HiddenAdminPanel';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';

type RouteState =
  | { view: 'home' }
  | { view: 'collection'; slug: CollectionSlug | 'all' }
  | { view: 'product'; productId: string }
  | { view: 'story' }
  | { view: 'contact' }
  | { view: 'admin' };

const STORAGE_KEYS = {
  cart: 'mandodari_cart_v1',
  wishlist: 'mandodari_wishlist_v1',
  recent: 'mandodari_recent_v1',
  products: 'mandodari_products_v6',
  reviews: 'mandodari_reviews_v2',
  announcement: 'mandodari_announcement_v1',
};

function parseRouteFromLocation(): RouteState {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let pathname = window.location.pathname;
  if (base && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length);
  }
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean) return { view: 'home' };

  const parts = clean.split('/');
  if (parts[0] === 'studio-admin') return { view: 'admin' };
  if (parts[0] === 'our-story') return { view: 'story' };
  if (parts[0] === 'contact') return { view: 'contact' };
  if (parts[0] === 'collections' && parts[1]) {
    const slug = parts[1];
    if (slug === 'all' || COLLECTIONS.some((c) => c.slug === slug)) {
      return { view: 'collection', slug: slug as CollectionSlug | 'all' };
    }
  }
  if (parts[0] === 'products' && parts[1]) {
    const prod = PRODUCTS.find((p) => p.slug === parts[1] || p.id === parts[1]);
    if (prod) return { view: 'product', productId: prod.id };
  }
  return { view: 'home' };
}

function buildUrlForRoute(route: RouteState): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (route.view === 'admin') return `${base}/studio-admin`;
  if (route.view === 'story') return `${base}/our-story`;
  if (route.view === 'contact') return `${base}/contact`;
  if (route.view === 'collection') return `${base}/collections/${route.slug}`;
  if (route.view === 'product') {
    const prod = PRODUCTS.find((p) => p.id === route.productId);
    return `${base}/products/${prod?.slug ?? route.productId}`;
  }
  return base ? `${base}/` : '/';
}

export function App() {
  const { scrollYProgress } = useScroll();
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());

  // Dynamic Catalog, Reviews & Announcement (editable in Hidden Admin Panel)
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.products);
      return raw ? JSON.parse(raw) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reviews);
      return raw ? JSON.parse(raw) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [announcement, setAnnouncement] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.announcement) || STORE_INFO.announcement;
    } catch {
      return STORE_INFO.announcement;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(catalogProducts));
  }, [catalogProducts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.announcement, announcement);
  }, [announcement]);

  // Secret keyboard shortcut Ctrl + Shift + M to open Hidden Studio Admin
  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setRoute({ view: 'admin' });
        window.history.pushState(null, '', buildUrlForRoute({ view: 'admin' }));
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    const onPopState = () => setRoute(parseRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.view === 'home') {
      updateHomeSeo();
    } else if (route.view === 'collection') {
      const col =
        route.slug === 'all' ? null : COLLECTIONS.find((c) => c.slug === route.slug) ?? null;
      updateCollectionSeo(col);
    } else if (route.view === 'product') {
      const prod = PRODUCTS.find((p) => p.id === route.productId);
      if (prod) updateProductSeo(prod);
    } else if (route.view === 'story') {
      updateStaticPageSeo(
        'Our Story | Mandodari Ceylon',
        STORE_INFO.originStatement,
        'Our Story'
      );
    } else if (route.view === 'contact') {
      updateStaticPageSeo(
        'Contact Us | Mandodari Ceylon',
        `Contact Mandodari Ceylon (Pvt) Ltd in Peliyagoda, Sri Lanka at ${STORE_INFO.phoneDisplay} or ${STORE_INFO.email}.`,
        'Contact'
      );
    }
  }, [route]);

  // Persistent Shopping Bag
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      if (!raw) return [];
      const parsed: { id: string; quantity: number }[] = JSON.parse(raw);
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: entry.quantity } : null;
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  // Persistent Wishlist
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.wishlist);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Recently Viewed
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.recent);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.cart,
      JSON.stringify(cartItems.map((i) => ({ id: i.product.id, quantity: i.quantity })))
    );
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentIds));
  }, [recentIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const pushRoute = (next: RouteState) => {
    setRoute(next);
    const nextUrl = buildUrlForRoute(next);
    if (window.location.pathname !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  };

  const navigateHome = () => {
    pushRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateCollection = (slug: CollectionSlug | 'all') => {
    pushRoute({ view: 'collection', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateStory = () => {
    pushRoute({ view: 'story' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateContact = () => {
    pushRoute({ view: 'contact' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateProduct = (product: Product) => {
    pushRoute({ view: 'product', productId: product.id });
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} to Bag`);
  };

  const handleAddMultipleToCart = (productsToAdd: Product[]) => {
    setCartItems((prev) => {
      let next = [...prev];
      for (const product of productsToAdd) {
        const existing = next.find((i) => i.product.id === product.id);
        if (existing) {
          next = next.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        } else {
          next.push({ product, quantity: 1 });
        }
      }
      return next;
    });
    showToast(`Added ${productsToAdd.length} curated items to Bag`);
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed ${product?.name ?? 'item'} from Wishlist`);
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${product?.name ?? 'item'} to Wishlist`);
      return [productId, ...prev];
    });
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  const recentlyViewedProducts = recentIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const specialFeatureProduct =
    PRODUCTS.find((p) => p.specialFeature) ?? PRODUCTS[1] ?? PRODUCTS[0];

  const activeProduct =
    route.view === 'product'
      ? PRODUCTS.find((p) => p.id === route.productId) ?? PRODUCTS[0]
      : null;

  const handleSubmitReview = (incoming: Omit<CustomerReview, 'id' | 'date' | 'status'>) => {
    const created: CustomerReview = {
      ...incoming,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      status: 'pending',
    };
    setReviews((prev) => [created, ...prev]);
    showToast('Review submitted for approval');
  };

  if (route.view === 'admin') {
    return (
      <HiddenAdminPanel
        products={catalogProducts}
        reviews={reviews}
        announcement={announcement}
        onUpdateProducts={setCatalogProducts}
        onResetProducts={() => {
          localStorage.removeItem(STORAGE_KEYS.products);
          setCatalogProducts(PRODUCTS);
        }}
        onUpdateReviews={setReviews}
        onUpdateAnnouncement={setAnnouncement}
        onExitAdmin={navigateHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col overflow-x-clip">
      {/* Luxury Opening Brand Curtain & Desktop Editorial Cursor */}
      <LuxuryExperienceChrome />

      {/* Subtle Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gold origin-left z-50 pointer-events-none"
      />

      <Navbar
        isSolidRoute={route.view !== 'home'}
        announcementText={announcement}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigateHome={navigateHome}
        onSelectCollection={navigateCollection}
        onNavigateStory={navigateStory}
        onNavigateContact={navigateContact}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {route.view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Hero
                onExploreCollection={() => navigateCollection('all')}
                onExploreStory={navigateStory}
                onOpenProduct={navigateProduct}
              />
              <BrandIntro onExploreStory={navigateStory} />
              <CollectionPanels onSelectCollection={(slug) => navigateCollection(slug)} />
              <FeaturedProducts
                products={catalogProducts}
                wishlistIds={wishlistIds}
                onToggleWishlist={handleToggleWishlist}
                onOpenProduct={navigateProduct}
                onQuickView={setQuickViewProduct}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onViewAll={() => navigateCollection('all')}
              />
              <EditorialStorySections
                specialProduct={specialFeatureProduct}
                onOpenProduct={navigateProduct}
                onAddToCart={(p) => handleAddToCart(p, 1)}
              />
              <GiftBoxBuilder onAddMultipleToCart={handleAddMultipleToCart} />
              <ReviewsAndPressSection
                reviews={reviews}
                onSubmitReview={handleSubmitReview}
              />
            </motion.div>
          )}

          {route.view === 'collection' && (
            <motion.div
              key={`collection-${route.slug}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CollectionView
                activeSlug={route.slug}
                products={catalogProducts}
                wishlistIds={wishlistIds}
                onSelectCollection={navigateCollection}
                onBackHome={navigateHome}
                onToggleWishlist={handleToggleWishlist}
                onOpenProduct={navigateProduct}
                onQuickView={setQuickViewProduct}
                onAddToCart={(p) => handleAddToCart(p, 1)}
              />
            </motion.div>
          )}

          {route.view === 'product' && activeProduct && (
            <motion.div
              key={`product-${activeProduct.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ProductDetailView
                product={activeProduct}
                allProducts={PRODUCTS}
                recentlyViewed={recentlyViewedProducts}
                wishlistIds={wishlistIds}
                onBackHome={navigateHome}
                onSelectCollection={navigateCollection}
                onOpenProduct={navigateProduct}
                onQuickView={setQuickViewProduct}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          )}

          {route.view === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <OurStoryPage
                onBackHome={navigateHome}
                onExploreShop={() => navigateCollection('all')}
                onOpenContact={navigateContact}
              />
            </motion.div>
          )}

          {route.view === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ContactPage onBackHome={navigateHome} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sections 10–13 appear seamlessly on Home, and Footer remains persistent across views */}
        {route.view === 'home' ? (
          <GallerySocialNewsletterFooter
            onSelectCollection={navigateCollection}
            onNavigateHome={navigateHome}
          />
        ) : (
          <footer id="contact-footer" className="bg-forest text-ivory border-t border-gold/25 py-12">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/75">
              <p>© {new Date().getFullYear()} {STORE_INFO.brandName}</p>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
                <p>{STORE_INFO.address} · {STORE_INFO.phoneDisplay}</p>
                <span className="text-[11px] tracking-wide text-ivory/65">
                  Develop by <span className="text-gold-light font-medium">Eflash</span>
                </span>
              </div>
            </div>
          </footer>
        )}
      </main>

      {/* Modals & Drawers */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={navigateProduct}
        onSelectCollection={(slug) => navigateCollection(slug)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        items={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(p) => handleAddToCart(p, 1)}
        onOpenProduct={navigateProduct}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onOpenFullPage={navigateProduct}
      />

      {/* Subtle Feedback Toast */}
      {toast && !cartOpen && !wishlistOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#0D261E] text-white border border-[#C4A46A]/60 shadow-editorial text-[11px] uppercase tracking-[0.18em] font-medium"
        >
          {toast}
        </motion.div>
      )}

      {/* Floating Bottom-Right WhatsApp Concierge Button */}
      <a
        href={`https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Mandodari Ceylon! I would like to inquire about your products.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Mandodari Ceylon on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#173D30] hover:bg-[#1E5240] text-white border border-[#E6CB96]/60 shadow-[0_14px_35px_-8px_rgba(13,38,30,0.6)] transition-all hover:scale-105"
      >
        <span className="relative flex items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/50 animate-ping" />
          <MessageCircle className="relative w-5 h-5 text-[#25D366]" strokeWidth={2} />
        </span>
        <span className="text-xs uppercase tracking-[0.16em] font-semibold">WhatsApp</span>
      </a>

      {/* Animated Spring Scroll-to-Top Button (neatly stacked above WhatsApp button) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 16 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-20 right-5 sm:bottom-24 sm:right-6 z-30 w-11 h-11 rounded-full bg-[#0D261E] hover:bg-[#173D30] text-[#E6CB96] border border-[#C4A46A]/60 shadow-xl flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
