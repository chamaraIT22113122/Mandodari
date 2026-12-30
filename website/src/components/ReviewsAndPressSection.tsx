import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Award, CheckCircle2, Send } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  status: 'approved' | 'pending';
  verifiedSource?: string;
}

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-goodmarket-usa',
    author: 'International Visitor',
    location: 'United States · Good Market Sri Lanka',
    productName: 'Ceylon Spices Tea Mix',
    rating: 5,
    comment:
      'Stopped by the Mandodari Ceylon stall at Good Market—loved discovering authentic handmade Sri Lankan spices and natural oils crafted with care.',
    date: 'Dec 2026',
    status: 'approved',
    verifiedSource: 'Good Market Sri Lanka',
  },
  {
    id: 'rev-goodmarket-tw',
    author: 'Taiwanese Guest',
    location: 'Taiwan · Good Market Sri Lanka',
    productName: 'Mandodari Handmade Herbal Soap',
    rating: 5,
    comment:
      'Beautifully handmade natural Ceylon products. The herbal soaps and botanical oils make wonderful gifts to bring back home.',
    date: 'Dec 2026',
    status: 'approved',
    verifiedSource: 'Good Market Sri Lanka',
  },
  {
    id: 'rev-saviyaka',
    author: 'Exhibition Guest',
    location: 'Colombo · Saviyaka Abhiman 2026 (BMICH)',
    productName: 'Rosemary Hair Oil',
    rating: 5,
    comment:
      'Pure, lightweight herbal oil with a genuine rosemary aroma and zero artificial scent. Proud to support a Sri Lankan women-led brand.',
    date: 'Dec 2026',
    status: 'approved',
    verifiedSource: 'BMICH Exhibition',
  },
];

const FEATURED_EVENTS = [
  { title: 'NIA Awards 2026', sub: 'Innovation & Commercialization' },
  { title: 'Good Market Sri Lanka', sub: 'Verified Artisan Vendor' },
  { title: 'Saviyaka Abhiman 2026', sub: 'Sampath Saviya · BMICH' },
  { title: 'Pakistan Lifestyle Exhibition', sub: 'International Showcase' },
];

interface ReviewsAndPressSectionProps {
  reviews: CustomerReview[];
  onSubmitReview: (review: Omit<CustomerReview, 'id' | 'date' | 'status'>) => void;
}

export const ReviewsAndPressSection: React.FC<ReviewsAndPressSectionProps> = ({
  reviews,
  onSubmitReview,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [productName, setProductName] = useState(PRODUCTS[0].name);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const approvedReviews = reviews.filter((r) => r.status === 'approved');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onSubmitReview({
      author: author.trim(),
      location: location.trim() || 'Sri Lanka',
      productName,
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setLocation('');
    setRating(5);
    setComment('');
    setSubmitted(true);
    setShowForm(false);
  };

  return (
    <section className="bg-[#FAF7F2] border-t border-[#DDD3C1]">
      {/* Featured At / Recognition Strip */}
      <div className="bg-[#0D261E] text-white border-b border-[#C4A46A]/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10">
          <p className="text-center text-[10px] uppercase tracking-[0.32em] text-[#E6CB96] font-semibold mb-6">
            Recognised &amp; Showcased At
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {FEATURED_EVENTS.map((ev) => (
              <div
                key={ev.title}
                className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10"
              >
                <p className="font-serif text-xl sm:text-2xl text-white font-medium">{ev.title}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] mt-1">
                  {ev.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Customer Reviews & Add a Review */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              <Award className="w-4 h-4" />
              Community Voices
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
              Loved in Sri Lanka &amp; Beyond
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setSubmitted(false);
            }}
            className="self-start md:self-auto px-6 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            {showForm ? 'Close Review Form' : 'Write a Review'}
          </button>
        </div>

        {/* Review Submission Confirmation */}
        {submitted && (
          <div className="mb-8 p-4 rounded-2xl bg-[#EDE5D6] border border-[#173D30]/30 flex items-center gap-3 text-sm text-[#112A22]">
            <CheckCircle2 className="w-5 h-5 text-[#173D30] shrink-0" />
            <span>
              Thank you for sharing your experience! Your review has been submitted for approval by
              Mandodari Ceylon.
            </span>
          </div>
        )}

        {/* Interactive Add Review Form */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="mb-12 p-6 sm:p-8 rounded-3xl bg-[#F6F1E7] border border-[#DDD3C1] shadow-editorial space-y-5"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-[#112A22]">
              Share Your Mandodari Experience
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Dilini S."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-1.5">
                  City / Country
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Colombo, Sri Lanka"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-1.5">
                  Product
                </label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-2">
                Rating
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        star <= rating
                          ? 'fill-[#C4A46A] text-[#C4A46A]'
                          : 'text-[#C9BFA9]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-1.5">
                Your Review *
              </label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what you loved about the product, aroma, or texture..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22] resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <Send className="w-4 h-4 text-[#E6CB96]" />
              Submit Review
            </button>
          </motion.form>
        )}

        {/* Approved Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approvedReviews.map((rev, idx) => (
            <motion.article
              key={rev.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#F6F1E7] border border-[#DDD3C1] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-[#C4A46A] text-[#C4A46A]' : 'text-[#D3C8B5]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
                    {rev.date}
                  </span>
                </div>

                <p className="font-serif italic text-xl text-[#112A22] leading-snug">
                  “{rev.comment}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DDD3C1]">
                <p className="text-sm font-semibold text-[#112A22]">{rev.author}</p>
                <p className="text-xs text-[#4A5952] mt-0.5">{rev.location}</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8C6C3A] font-semibold mt-2">
                  {rev.productName}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
