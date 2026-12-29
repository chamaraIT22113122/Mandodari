import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Heart,
  Plus,
  Minus,
  MessageCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product, STORE_INFO, CollectionSlug } from '../data/catalog';
import { ProductCard } from './FeaturedProducts';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  recentlyViewed: Product[];
  wishlistIds: string[];
  onBackHome: () => void;
  onSelectCollection: (slug: CollectionSlug) => void;
  onOpenProduct: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (p: Product, quantity: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  recentlyViewed,
  wishlistIds,
  onBackHome,
  onSelectCollection,
  onOpenProduct,
  onQuickView,
  onToggleWishlist,
  onAddToCart,
}) => {
  const gallery = [product.image, ...(product.secondaryImage ? [product.secondaryImage] : [])];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'usage' | 'shipping'>(
    'details'
  );

  useEffect(() => {
    setActiveImgIdx(0);
    setZoomed(false);
    setQty(1);
    setActiveTab('details');
  }, [product.id]);

  const isWishlisted = wishlistIds.includes(product.id);
  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const recentOthers = recentlyViewed.filter((p) => p.id !== product.id).slice(0, 4);

  const whatsappDirectUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mandodari Ceylon! I would like to inquire & order:\n• ${product.name} (SKU: ${product.sku}) × ${qty}\nPlease confirm current pricing & delivery.`
  )}`;

  return (
    <div className="pt-[100px] pb-24 lg:pb-12 bg-ivory min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-ivory-border bg-ivory-light">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal-muted">
          <button type="button" onClick={onBackHome} className="hover:text-forest">
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onSelectCollection(product.category)}
            className="hover:text-forest"
          >
            {product.categoryLabel}
          </button>
          <span>/</span>
          <span className="text-forest font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Product Layout */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Gallery with Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/4.6] bg-ivory-deep overflow-hidden group">
              <img
                src={gallery[activeImgIdx]}
                alt={product.name}
                onClick={() => setZoomed((z) => !z)}
                className={`w-full h-full object-cover cursor-zoom-in transition-transform duration-500 ${
                  zoomed
                    ? 'scale-[1.7] cursor-zoom-out'
                    : activeImgIdx === 0
                    ? product.imageCropClass ?? ''
                    : ''
                }`}
              />
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="absolute bottom-4 right-4 w-10 h-10 bg-ivory/90 text-forest flex items-center justify-center hover:bg-white transition-colors"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => {
                      setActiveImgIdx(i);
                      setZoomed(false);
                    }}
                    className={`w-20 h-24 bg-ivory-deep overflow-hidden border transition-colors ${
                      activeImgIdx === i ? 'border-forest' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className={`w-full h-full object-cover ${
                        i === 0 ? product.imageCropClass ?? '' : ''
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Information */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onSelectCollection(product.category)}
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-gold-dark hover:text-forest mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {product.categoryLabel}
            </button>

            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-forest leading-[1.08]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="font-serif text-2xl text-forest">{product.priceLabel}</span>
              <span className="text-ivory-border">|</span>
              <span className="text-xs uppercase tracking-[0.18em] text-charcoal-soft">
                SKU {product.sku} · Origin: {product.origin}
              </span>
            </div>

            <p className="mt-6 text-sm sm:text-base text-charcoal-muted leading-[1.85] font-light">
              {product.fullDescription}
            </p>

            {/* Purchase Controls */}
            <div className="mt-8 pt-6 border-t border-ivory-border space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-ivory-border bg-ivory-light">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3.5 text-forest"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium text-charcoal">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3.5 text-forest"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, qty)}
                  className="flex-1 min-w-[180px] py-4 px-6 bg-forest hover:bg-forest-light text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  Add to Bag
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="p-4 border border-ivory-border hover:border-forest text-forest transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${isWishlisted ? 'fill-forest text-forest' : ''}`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 border border-forest text-forest hover:bg-forest hover:text-white text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                Order &amp; Price Inquiry on WhatsApp
              </a>
            </div>

            {/* Product Details Tabs */}
            <div className="mt-10">
              <div className="flex flex-wrap gap-6 border-b border-ivory-border text-[10px] uppercase tracking-[0.22em] font-medium">
                {(
                  [
                    { id: 'details', label: 'Details' },
                    { id: 'ingredients', label: 'Ingredients / Materials' },
                    { id: 'usage', label: 'Usage' },
                    { id: 'shipping', label: 'Shipping & Returns' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`pb-3 border-b transition-colors ${
                      activeTab === t.id
                        ? 'border-forest text-forest'
                        : 'border-transparent text-charcoal-soft hover:text-forest'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="pt-5 text-sm text-charcoal-muted leading-relaxed font-light min-h-[110px]">
                {activeTab === 'details' && (
                  <p>
                    {product.shortDescription} Country of Origin: {product.origin}. Crafted by{' '}
                    {STORE_INFO.brandName}.
                  </p>
                )}
                {activeTab === 'ingredients' && (
                  <ul className="space-y-1.5">
                    {product.ingredients.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-gold-dark">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'usage' && (
                  <ol className="space-y-1.5 list-decimal list-inside">
                    {product.usageNotes.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ol>
                )}
                {activeTab === 'shipping' && (
                  <p>
                    Dispatched from Peliyagoda, Sri Lanka. Delivery timelines, shipping fees, and
                    return terms are confirmed directly upon order inquiry at{' '}
                    {STORE_INFO.phoneDisplay} or {STORE_INFO.email}.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24 pt-16 border-t border-ivory-border">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark">
              From the Same Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest mt-2 mb-10">
              You May Also Appreciate
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-10">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(prod) => onAddToCart(prod, 1)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentOthers.length > 0 && (
          <div className="mt-20 pt-14 border-t border-ivory-border">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark">
              Continue Exploring
            </p>
            <h2 className="font-serif text-3xl text-forest mt-2 mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-10">
              {recentOthers.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(prod) => onAddToCart(prod, 1)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Mobile Sticky Purchase Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-ivory/95 backdrop-blur-md border-t border-ivory-border px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-serif text-lg text-forest truncate">{product.name}</p>
          <p className="text-[11px] text-charcoal-muted">{product.priceLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => onAddToCart(product, qty)}
          className="px-6 py-3 bg-forest text-white text-[10px] uppercase tracking-[0.2em] font-medium shrink-0"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
};
