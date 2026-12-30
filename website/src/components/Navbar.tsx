import { assetUrl } from '../utils/assets';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Search,
  Heart,
  Menu,
  X,
} from 'lucide-react';
import { COLLECTIONS, CollectionSlug, STORE_INFO } from '../data/catalog';

interface NavbarProps {
  isSolidRoute: boolean;
  announcementText?: string;
  cartCount: number;
  wishlistCount: number;
  onNavigateHome: () => void;
  onSelectCollection: (slug: CollectionSlug | 'all') => void;
  onNavigateStory: () => void;
  onNavigateContact: () => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isSolidRoute,
  announcementText,
  cartCount,
  wishlistCount,
  onNavigateHome,
  onSelectCollection,
  onNavigateStory,
  onNavigateContact,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lightMode = isSolidRoute || scrolled || mobileOpen;

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* SECTION 01 — High-Contrast Announcement Bar */}
      <div className="bg-[#0D261E] text-[#FAF7F2] text-[10px] sm:text-[11px] tracking-[0.2em] uppercase border-b border-[#C4A46A]/25">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-8 flex items-center justify-between gap-4">
          <p className="truncate font-medium text-[#FAF7F2]">
            {announcementText || STORE_INFO.announcement}
          </p>
          <a
            href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline shrink-0 text-[#E6CB96] hover:text-white font-medium transition-colors"
          >
            Concierge · {STORE_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* SECTION 02 — Floating Glassmorphic Modern Navigation */}
      <div className="px-3 sm:px-6 lg:px-10 pt-2.5">
        <nav
          aria-label="Primary"
          className={`max-w-[1400px] mx-auto rounded-2xl transition-all duration-300 border ${
            lightMode
              ? 'bg-[#FAF7F2] border-[#DDD3C1] text-[#112A22] shadow-[0_14px_40px_-14px_rgba(13,38,30,0.18)]'
              : 'bg-[#0D261E]/90 backdrop-blur-xl border-white/15 text-[#FFFFFF] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.35)]'
          }`}
        >
          <div className="px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: Mobile Trigger + Brand */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="lg:hidden p-1.5 rounded-lg hover:bg-black/10 transition-colors"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome();
                }}
                className="flex items-center gap-2.5 text-left group"
              >
                <img
                  src={assetUrl("/images/logo.png")}
                  alt="Mandodari Ceylon"
                  className="w-9 h-9 object-contain rounded-full bg-white p-0.5 border border-[#C4A46A]/60"
                />
                <div className="leading-none">
                  <span className="block font-serif text-lg sm:text-2xl tracking-[0.05em] sm:tracking-[0.06em] font-semibold">
                    MANDODARI
                  </span>
                  <span
                    className={`block text-[9px] uppercase tracking-[0.34em] mt-0.5 font-semibold ${
                      lightMode ? 'text-[#8C6C3A]' : 'text-[#E6CB96]'
                    }`}
                  >
                    Ceylon
                  </span>
                </div>
              </button>
            </div>

            {/* Center: Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {[
                { label: 'Home', action: onNavigateHome },
                { label: 'Shop', action: () => onSelectCollection('all') },
                { label: 'Our Story', action: onNavigateStory },
                { label: 'Contact', action: onNavigateContact },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors ${
                    lightMode
                      ? 'text-[#112A22] hover:bg-[#EDE5D6]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right: Utility Actions */}
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search products"
                className={`p-2 rounded-full transition-colors ${
                  lightMode ? 'hover:bg-[#EDE5D6] text-[#112A22]' : 'hover:bg-white/15 text-white'
                }`}
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label="Wishlist"
                className={`relative p-2 rounded-full transition-colors ${
                  lightMode ? 'hover:bg-[#EDE5D6] text-[#112A22]' : 'hover:bg-white/15 text-white'
                }`}
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#C4A46A] text-[#0D261E] text-[10px] font-bold flex items-center justify-center rounded-full"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Shopping bag"
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-colors ${
                  lightMode
                    ? 'bg-[#173D30] text-white hover:bg-[#225241]'
                    : 'bg-[#C4A46A] text-[#0D261E] hover:bg-[#D7BC8A]'
                }`}
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                <span className="hidden sm:inline">Bag</span>
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="font-bold"
                >
                  ({cartCount})
                </motion.span>
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-[#FAF7F2] text-[#112A22] border-t border-[#DDD3C1] rounded-b-2xl overflow-hidden"
              >
                <div className="px-6 py-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onNavigateHome();
                    }}
                    className="block w-full text-left font-serif text-2xl font-medium text-[#112A22] border-b border-[#DDD3C1] pb-2.5"
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectCollection('all');
                    }}
                    className="block w-full text-left font-serif text-2xl font-medium text-[#112A22] border-b border-[#DDD3C1] pb-2.5"
                  >
                    Shop All
                  </button>
                  <div className="grid grid-cols-2 gap-2 py-1">
                    {COLLECTIONS.map((col) => (
                      <button
                        key={col.slug}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          onSelectCollection(col.slug);
                        }}
                        className="text-left px-3 py-2 rounded-xl bg-[#EDE5D6] text-xs font-medium text-[#112A22]"
                      >
                        {col.shortTitle}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onNavigateStory();
                    }}
                    className="block w-full text-left font-serif text-2xl font-medium text-[#112A22] border-b border-[#DDD3C1] pb-2.5 pt-1"
                  >
                    Our Story
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onNavigateContact();
                    }}
                    className="block w-full text-left font-serif text-2xl font-medium text-[#112A22]"
                  >
                    Contact
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
};
