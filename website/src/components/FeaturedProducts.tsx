import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, Plus } from 'lucide-react';
import { Product } from '../data/catalog';
import { TiltCard3D } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col"
    >
      <TiltCard3D maxTilt={5} className="rounded-2xl overflow-hidden bg-[#EDE5D6] shadow-sm hover:shadow-editorial transition-shadow duration-300">
        <div className="relative aspect-[3/3.6] overflow-hidden">
          <button
            type="button"
            data-cursor="VIEW"
            onClick={() => onOpenProduct(product)}
            aria-label={`View ${product.name}`}
            className="block w-full h-full"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                product.imageCropClass ?? 'group-hover:scale-[1.06]'
              } ${product.secondaryImage ? 'group-hover:opacity-0' : ''}`}
            />
            {product.secondaryImage && (
              <img
                src={product.secondaryImage}
                alt={`${product.name} alternate view`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-700 ease-out"
              />
            )}
          </button>

          {/* Animated Wishlist Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF7F2]/95 shadow-sm flex items-center justify-center text-[#112A22] hover:bg-white transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-transform ${
                isWishlisted ? 'fill-[#173D30] text-[#173D30] scale-110' : 'text-[#112A22]'
              }`}
              strokeWidth={1.75}
            />
          </motion.button>

          {/* Floating Glass Action Bar */}
          <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#FAF7F2]/95 backdrop-blur-md text-[#112A22] hover:bg-white text-[11px] uppercase tracking-[0.14em] font-semibold shadow-sm"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              aria-label={`Add ${product.name} to bag`}
              className="p-2.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-[#E6CB96] shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </TiltCard3D>

      {/* Crisp High-Contrast Details */}
      <div className="pt-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
            {product.categoryLabel}
          </p>
          <button
            type="button"
            data-cursor="VIEW"
            onClick={() => onOpenProduct(product)}
            className="text-left block mt-1"
          >
            <h3 className="font-serif text-xl sm:text-2xl leading-snug font-medium text-[#112A22] group-hover:text-[#173D30] transition-colors">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="mt-3 pt-3 border-t border-[#DDD3C1] flex items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-medium text-[#2A3530]">
            {product.priceLabel}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="px-3.5 py-1.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-[10px] uppercase tracking-[0.16em] font-semibold transition-colors"
          >
            + Add
          </button>
        </div>
      </div>
    </motion.article>
  );
};

interface FeaturedProductsProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAll: () => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onViewAll,
}) => {
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <section className="py-24 lg:py-32 bg-[#EDE5D6] border-y border-[#DDD3C1]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              Selected Editions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
              Curated for the Art of Living.
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="self-start sm:self-auto px-6 py-3 rounded-full border border-[#173D30] text-[#173D30] hover:bg-[#173D30] hover:text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            Shop All ({products.length})
          </button>
        </div>

        {/* 4-Column Desktop / 2-Column Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-12">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
