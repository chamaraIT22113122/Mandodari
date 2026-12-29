import { assetUrl } from '../utils/assets';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Instagram, ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, CollectionSlug, STORE_INFO, INSTAGRAM_POSTS } from '../data/catalog';

interface GallerySocialNewsletterFooterProps {
  onSelectCollection: (slug: CollectionSlug | 'all') => void;
  onNavigateHome: () => void;
}

const GALLERY_PLATES = [
  { src: assetUrl('/images/journal-ayurvedic-oil-ritual.jpg'), caption: 'Sri Lankan Ayurvedic Spa Sanctuary', span: 'md:col-span-5 h-[320px] lg:h-[400px]' },
  { src: assetUrl('/images/journal-cinnamon-harvest.jpg'), caption: 'Hand-Peeled True Ceylon Cinnamon', span: 'md:col-span-4 h-[320px] lg:h-[400px]' },
  { src: assetUrl('/images/editorial-aloe-gel.jpg'), caption: 'Fresh Island Aloe Vera Harvest', span: 'md:col-span-3 h-[320px] lg:h-[400px]' },
  { src: assetUrl('/images/skincare-gift-set.png'), caption: 'Coastal Island Botanical Rituals', span: 'md:col-span-4 h-[270px] lg:h-[320px]' },
  { src: assetUrl('/images/lip-balm.png'), caption: 'Small-Batch Botanical Lip Care', span: 'md:col-span-4 h-[270px] lg:h-[320px]', crop: 'scale-[1.38]' },
  { src: assetUrl('/images/herbal-soap.jpeg'), caption: 'Veniwel & Sandalwood Cold-Process Soap', span: 'md:col-span-4 h-[270px] lg:h-[320px]', crop: 'scale-[1.76]' },
];

export const GallerySocialNewsletterFooter: React.FC<GallerySocialNewsletterFooterProps> = ({
  onSelectCollection,
  onNavigateHome,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* SECTION 10 — Lifestyle Editorial Gallery */}
      <section className="py-24 lg:py-32 bg-[#F6F1E7]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              Visual Journal
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
              The World of Mandodari Ceylon
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {GALLERY_PLATES.map((plate, idx) => (
              <motion.figure
                key={plate.caption}
                initial={{ opacity: 0, y: 24, clipPath: 'inset(10% 0% 0% 0%)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className={`${plate.span} group relative rounded-2xl bg-[#EDE5D6] overflow-hidden shadow-sm hover:shadow-editorial transition-shadow duration-500`}
              >
                <img
                  src={plate.src}
                  alt={plate.caption}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                    plate.crop ? `${plate.crop} group-hover:scale-[1.48]` : 'group-hover:scale-[1.06]'
                  }`}
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#081A14]/90 via-[#081A14]/45 to-transparent text-xs uppercase tracking-[0.18em] text-white font-medium">
                  {plate.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — Official @ceylonmandodari Instagram Showcase */}
      <section className="py-24 bg-[#EDE5D6] border-y border-[#DDD3C1]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#8C6C3A] font-semibold">
                <Instagram className="w-4 h-4" />
                {STORE_INFO.instagramHandle} · Official Feed
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#112A22] mt-2">
                FOLLOW THE WORLD OF MANDODARI.
              </h2>
              <p className="text-sm text-[#3A4741] mt-2 max-w-xl">
                Real moments from Good Market Sri Lanka, exhibitions, our NIA Awards milestone, and
                new handmade soap &amp; botanical releases.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E6CB96]" />
                Follow {STORE_INFO.instagramHandle}
              </a>
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#173D30] text-[#112A22] hover:bg-[#173D30] hover:text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-[#173D30] shadow-sm hover:shadow-editorial transition-shadow"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A14]/95 via-[#081A14]/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#E6CB96] group-hover:text-[#0D261E] transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                    {post.tag} · {post.date}
                  </p>
                  <p className="text-[11px] text-white line-clamp-2 mt-0.5 leading-snug">
                    {post.caption}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 — Newsletter */}
      <section className="py-24 bg-[#F6F1E7] text-center">
        <div className="max-w-xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
            The Ceylon Dispatch
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-3">
            Stay Connected with Ceylon.
          </h2>
          <p className="mt-4 text-sm text-[#3A4741] leading-relaxed">
            Receive updates on new botanical formulations, spice harvests, and seasonal hand-woven
            pieces.
          </p>

          {subscribed ? (
            <div className="mt-8 py-4 px-6 rounded-2xl border border-[#173D30]/30 bg-[#EDE5D6] text-sm font-medium text-[#112A22]">
              Thank you for subscribing to Mandodari Ceylon.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="mt-8">
              <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22] placeholder:text-[#6B7570]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4 text-[#E6CB96]" strokeWidth={1.75} />
                </button>
              </div>
              {error && <p className="text-xs text-red-700 mt-2.5 text-left pl-4">{error}</p>}
              <p className="text-xs text-[#4A5952] mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 13 — High-Contrast Deep Forest Green Footer */}
      <footer id="contact-footer" className="bg-[#0D261E] text-[#FAF7F2] border-t border-[#C4A46A]/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={onNavigateHome}
                className="flex items-center gap-3 text-left"
              >
                <img
                  src={assetUrl("/images/logo.png")}
                  alt="Mandodari Ceylon"
                  className="w-11 h-11 object-contain rounded-full bg-white p-0.5 border border-[#C4A46A]"
                />
                <div>
                  <p className="font-serif text-2xl tracking-[0.06em] font-semibold text-white">
                    MANDODARI
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.34em] text-[#E6CB96] font-semibold">
                    Ceylon · Sri Lanka
                  </p>
                </div>
              </button>
              <p className="mt-6 text-xs sm:text-sm text-[#E5DFD3] leading-[1.8] max-w-xs">
                {STORE_INFO.originStatement}
              </p>
            </div>

            {/* Shop Collections */}
            <div className="lg:col-span-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E6CB96] font-semibold mb-5">
                Shop Collections
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]">
                {COLLECTIONS.map((col) => (
                  <li key={col.slug}>
                    <button
                      type="button"
                      onClick={() => onSelectCollection(col.slug)}
                      className="hover:text-[#E6CB96] transition-colors"
                    >
                      {col.title}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCollection('all')}
                    className="hover:text-[#E6CB96] transition-colors pt-1 font-medium"
                  >
                    Shop All Products
                  </button>
                </li>
              </ul>
            </div>

            {/* Information */}
            <div className="lg:col-span-2">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E6CB96] font-semibold mb-5">
                Information
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF7F2]">
                <li>
                  <a
                    href="https://mandodariceylon.linker.store/pages/returns-refunds-cancellations-exchange-policy"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#E6CB96] transition-colors"
                  >
                    Returns &amp; Exchanges
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STORE_INFO.email}?subject=Shipping%20Information%20Inquiry`}
                    className="hover:text-[#E6CB96] transition-colors"
                  >
                    Shipping Information
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STORE_INFO.email}?subject=Privacy%20%26%20Terms%20Inquiry`}
                    className="hover:text-[#E6CB96] transition-colors"
                  >
                    Privacy &amp; Terms
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#E6CB96] transition-colors"
                  >
                    Wholesale &amp; Export
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E6CB96] font-semibold mb-5">
                Contact
              </p>
              <div className="space-y-2.5 text-sm text-[#FAF7F2]">
                <p>{STORE_INFO.address}</p>
                <p>
                  <a
                    href={`tel:${STORE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                    className="hover:text-[#E6CB96] transition-colors font-medium"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="hover:text-[#E6CB96] transition-colors"
                  >
                    {STORE_INFO.email}
                  </a>
                </p>
                <p>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E6CB96] hover:text-white transition-colors font-medium"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    {STORE_INFO.instagramHandle}
                  </a>
                </p>
                <p className="text-xs text-[#CFC7B8] pt-2">
                  Payment options confirmed upon order inquiry (Sri Lanka delivery &amp; export).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CFC7B8]">
            <p>© {new Date().getFullYear()} {STORE_INFO.brandName}</p>
            <p>Crafted in Sri Lanka · The Essence of Ceylon</p>
          </div>
        </div>
      </footer>
    </>
  );
};
