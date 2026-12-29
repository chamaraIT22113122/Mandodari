import { assetUrl } from '../utils/assets';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Search,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { COLLECTIONS, CollectionSlug, STORE_INFO } from '../data/catalog';

interface NavbarProps {
  isSolidRoute: boolean;
  cartCount: number;
  wishlistCount: number;
  onNavigateHome: () => void;
  onSelectCollection: (slug: CollectionSlug | 'all') => void;
  onNavigateStory: () => void;
  onNavigateContact: () => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isSolidRoute,
  cartCount,
  wishlistCount,
  onNavigateHome,
  onSelectCollection,
  onNavigateStory,
  onNavigateContact,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenAccount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredCol, setHoveredCol] = useState<CollectionSlug>(COLLECTIONS[0].slug);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lightMode = isSolidRoute || scrolled || megaOpen || mobileOpen;
  const activeMegaCol = COLLECTIONS.find((c) => c.slug === hoveredCol) ?? COLLECTIONS[0];

  return (
    <header
      className="fixed top-0 inset-x-0 z-40"
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/* SECTION 01 — High-Contrast Announcement Bar */}
      <div className="bg-[#0D261E] text-[#FAF7F2] text-[10px] sm:text-[11px] tracking-[0.2em] uppercase border-b border-[#C4A46A]/25">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 h-8 flex items-center justify-between gap-4">
          <p className="truncate font-medium text-[#FAF7F2]">{STORE_INFO.announcement}</p>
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
                {
                  label: 'Shop',
                  action: () => {
                    setMegaOpen(false);
                    onSelectCollection('all');
                  },
                },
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

              <button
                type="button"
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors ${
                  lightMode
                    ? 'text-[#112A22] hover:bg-[#EDE5D6]'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Collections
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              {[
                { label: 'Our Story', action: onNavigateStory },
                { label: 'Contact', action: onNavigateContact },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMegaOpen(false);
                    item.action();
                  }}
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
                onClick={onOpenAccount}
                aria-label="Account & Order Inquiries"
                className={`hidden sm:inline-flex p-2 rounded-full transition-colors ${
                  lightMode ? 'hover:bg-[#EDE5D6] text-[#112A22]' : 'hover:bg-white/15 text-white'
                }`}
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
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

          {/* Interactive Editorial Mega-Menu */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="hidden lg:block bg-[#FAF7F2] text-[#112A22] border-t border-[#DDD3C1] rounded-b-2xl overflow-hidden"
              >
                <div className="px-10 py-8 grid grid-cols-12 gap-10 items-center">
                  <div className="col-span-5 space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6C3A] font-semibold mb-3">
                      Explore by Collection
                    </p>
                    {COLLECTIONS.map((col) => {
                      const active = col.slug === hoveredCol;
                      return (
                        <button
                          key={col.slug}
                          type="button"
                          onMouseEnter={() => setHoveredCol(col.slug)}
                          onClick={() => {
                            setMegaOpen(false);
                            onSelectCollection(col.slug);
                          }}
                          className={`w-full text-left py-2.5 px-3 rounded-xl flex items-center justify-between transition-colors ${
                            active
                              ? 'bg-[#173D30] text-white'
                              : 'text-[#112A22] hover:bg-[#EDE5D6]'
                          }`}
                        >
                          <span className="font-serif text-2xl font-medium">{col.title}</span>
                          <ArrowUpRight
                            className={`w-4 h-4 ${active ? 'text-[#E6CB96]' : 'text-[#8C6C3A]'}`}
                            strokeWidth={1.75}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="col-span-7 grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-7 aspect-[16/10] rounded-2xl bg-[#EDE5D6] overflow-hidden">
                      <img
                        src={activeMegaCol.image}
                        alt={activeMegaCol.title}
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          activeMegaCol.imageCropClass ?? ''
                        }`}
                      />
                    </div>
                    <div className="col-span-5">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                        {activeMegaCol.eyebrow}
                      </p>
                      <h3 className="font-serif text-3xl font-medium text-[#112A22] mt-1.5">
                        {activeMegaCol.title}
                      </h3>
                      <p className="text-xs text-[#3D4B45] leading-relaxed mt-3">
                        {activeMegaCol.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setMegaOpen(false);
                          onSelectCollection(activeMegaCol.slug);
                        }}
                        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173D30] text-white hover:bg-[#225241] text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors"
                      >
                        Explore
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E6CB96]" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
                    className="block w-full text-left font-serif text-2xl font-medium text-[#112A22] border-b border-[#DDD3C1] pb-2.5"
                  >
                    Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAccount();
                    }}
                    className="block w-full text-left text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6C3A] pt-1"
                  >
                    Client Concierge &amp; Account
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
