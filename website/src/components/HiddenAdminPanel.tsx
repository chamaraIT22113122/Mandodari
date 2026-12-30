import React, { useState } from 'react';
import {
  Lock,
  LogOut,
  Check,
  Trash2,
  Plus,
  Download,
  RotateCcw,
  Star,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { Product, COLLECTIONS, CollectionSlug } from '../data/catalog';
import { CustomerReview } from './ReviewsAndPressSection';

interface HiddenAdminPanelProps {
  products: Product[];
  reviews: CustomerReview[];
  announcement: string;
  onUpdateProducts: (next: Product[]) => void;
  onResetProducts: () => void;
  onUpdateReviews: (next: CustomerReview[]) => void;
  onUpdateAnnouncement: (text: string) => void;
  onExitAdmin: () => void;
}

const PASSCODE_STORAGE_KEY = 'mandodari_admin_passcode_v1';
const DEFAULT_PASSCODE = 'MANDODARI2026';

export const HiddenAdminPanel: React.FC<HiddenAdminPanelProps> = ({
  products,
  reviews,
  announcement,
  onUpdateProducts,
  onResetProducts,
  onUpdateReviews,
  onUpdateAnnouncement,
  onExitAdmin,
}) => {
  const [storedPasscode, setStoredPasscode] = useState<string>(() => {
    try {
      return localStorage.getItem(PASSCODE_STORAGE_KEY) || DEFAULT_PASSCODE;
    } catch {
      return DEFAULT_PASSCODE;
    }
  });
  const [authenticated, setAuthenticated] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'reviews' | 'products' | 'settings'>('reviews');

  // New Product form
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<CollectionSlug>('natural-beauty');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');

  // New Passcode
  const [nextPasscode, setNextPasscode] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === storedPasscode) {
      setAuthenticated(true);
      setAuthError('');
      setPassInput('');
    } else {
      setAuthError('Incorrect studio passcode.');
    }
  };

  const handlePriceUpdate = (productId: string, rawVal: string) => {
    const trimmed = rawVal.trim();
    const numeric = trimmed === '' ? null : Number(trimmed);
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      if (numeric === null || Number.isNaN(numeric) || numeric <= 0) {
        return { ...p, priceLKR: null, priceLabel: 'Price upon request' };
      }
      return {
        ...p,
        priceLKR: numeric,
        priceLabel: `LKR ${numeric.toLocaleString('en-LK')}`,
      };
    });
    onUpdateProducts(updated);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const colMeta = COLLECTIONS.find((c) => c.slug === newCategory) ?? COLLECTIONS[0];
    const numPrice = newPrice.trim() ? Number(newPrice) : null;
    const slug = newName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    const created: Product = {
      id: `${slug}-${Date.now()}`,
      slug,
      sku: `MC-${Math.floor(100 + Math.random() * 900)}`,
      name: newName.trim(),
      category: newCategory,
      categoryLabel: colMeta.title,
      priceLKR: numPrice && !Number.isNaN(numPrice) ? numPrice : null,
      priceLabel:
        numPrice && !Number.isNaN(numPrice)
          ? `LKR ${numPrice.toLocaleString('en-LK')}`
          : 'Price upon request',
      availability: 'Available for Inquiry & Order',
      featured: true,
      image: colMeta.image,
      shortDescription: newDesc.trim() || 'Handcrafted Mandodari Ceylon natural creation.',
      fullDescription: newDesc.trim() || 'Handcrafted Mandodari Ceylon natural creation.',
      ingredients: ['100% Natural Sri Lankan Ingredients'],
      usageNotes: ['Use as part of your daily Ceylon ritual.'],
      origin: 'Sri Lanka',
      originalUrl: 'https://www.instagram.com/ceylonmandodari/',
    };
    onUpdateProducts([created, ...products]);
    setNewName('');
    setNewPrice('');
    setNewDesc('');
    flashNotice(`Added "${created.name}" to catalog`);
  };

  const handleExportJson = () => {
    const payload = JSON.stringify({ announcement, products, reviews }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mandodari-ceylon-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0B2019] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-[#14352A] border border-[#C4A46A]/40 p-8 sm:p-10 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-[#0D261E] border border-[#E6CB96]/50 text-[#E6CB96] flex items-center justify-center mb-6">
            <Lock className="w-5 h-5" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#E6CB96] font-semibold">
            Private Owner Access
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-white mt-1">
            Mandodari Studio Admin
          </h1>
          <p className="text-xs text-[#DFD8CA] mt-2 leading-relaxed">
            Enter your private studio passcode to moderate customer reviews, update product prices,
            and manage store announcements.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <input
              type="password"
              autoFocus
              value={passInput}
              onChange={(e) => {
                setPassInput(e.target.value);
                if (authError) setAuthError('');
              }}
              placeholder="Enter studio passcode"
              className="w-full px-4 py-3.5 rounded-xl bg-[#0D261E] border border-white/20 focus:border-[#E6CB96] focus:outline-none text-sm text-white placeholder:text-white/40"
            />
            {authError && <p className="text-xs text-red-300">{authError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#D7BC8A] hover:bg-[#E6CB96] text-[#0D261E] text-xs uppercase tracking-[0.2em] font-bold transition-colors"
            >
              Unlock Studio Console
            </button>
          </form>

          <button
            type="button"
            onClick={onExitAdmin}
            className="mt-6 inline-flex items-center gap-2 text-xs text-[#E6CB96] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Storefront
          </button>
        </div>
      </div>
    );
  }

  const pendingCount = reviews.filter((r) => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#112A22]">
      {/* Top Admin Header */}
      <header className="bg-[#0D261E] text-white border-b border-[#C4A46A]/35 sticky top-0 z-30">
        <div className="max-w-[1360px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#E6CB96]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#E6CB96] font-semibold">
                Hidden Owner Console
              </p>
              <h1 className="font-serif text-2xl leading-none">Mandodari Ceylon Studio</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5 text-[#E6CB96]" />
              Export Backup
            </button>
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D7BC8A] text-[#0D261E] text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              Exit to Store
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-6 py-10">
        {savedNotice && (
          <div className="mb-6 px-5 py-3 rounded-2xl bg-[#173D30] text-white text-xs font-medium">
            {savedNotice}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'reviews' as const, label: `Reviews (${reviews.length})`, badge: pendingCount },
            { id: 'products' as const, label: `Products & Prices (${products.length})`, badge: 0 },
            { id: 'settings' as const, label: 'Store Settings & Passcode', badge: 0 },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors inline-flex items-center gap-2 ${
                tab === t.id
                  ? 'bg-[#173D30] text-white'
                  : 'bg-[#FAF7F2] text-[#112A22] border border-[#DDD3C1] hover:border-[#173D30]'
              }`}
            >
              {t.label}
              {t.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#D7BC8A] text-[#0D261E] text-[10px] font-bold">
                  {t.badge} pending
                </span>
              )}
            </button>
          ))}
        </div>

        {/* TAB 1: REVIEWS MODERATION */}
        {tab === 'reviews' && (
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                        rev.status === 'approved'
                          ? 'bg-[#173D30] text-[#E6CB96]'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}
                    >
                      {rev.status}
                    </span>
                    <span className="text-sm font-semibold">{rev.author}</span>
                    <span className="text-xs text-[#4A5952]">· {rev.location}</span>
                    <span className="inline-flex items-center gap-0.5 text-xs text-[#8C6C3A]">
                      <Star className="w-3.5 h-3.5 fill-[#C4A46A] text-[#C4A46A]" />
                      {rev.rating}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#8C6C3A] uppercase tracking-wider">
                    {rev.productName} · {rev.date}
                  </p>
                  <p className="text-sm text-[#2A3530]">“{rev.comment}”</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {rev.status === 'pending' ? (
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateReviews(
                          reviews.map((r) => (r.id === rev.id ? { ...r, status: 'approved' } : r))
                        );
                        flashNotice(`Approved review by ${rev.author}`);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#173D30] text-white text-xs font-semibold"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E6CB96]" />
                      Approve Live
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateReviews(
                          reviews.map((r) => (r.id === rev.id ? { ...r, status: 'pending' } : r))
                        );
                        flashNotice(`Moved review by ${rev.author} to pending`);
                      }}
                      className="px-4 py-2 rounded-full border border-[#173D30]/30 text-xs font-semibold"
                    >
                      Hide
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onUpdateReviews(reviews.filter((r) => r.id !== rev.id));
                      flashNotice(`Deleted review by ${rev.author}`);
                    }}
                    aria-label="Delete review"
                    className="p-2 rounded-full border border-red-300 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: PRODUCTS & PRICES */}
        {tab === 'products' && (
          <div className="space-y-8">
            {/* Add New Product */}
            <form
              onSubmit={handleAddProduct}
              className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                Add New Product
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product Name (e.g. Ceylon Healing Clay)"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#C9BFA9] text-sm"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as CollectionSlug)}
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#C9BFA9] text-sm"
                >
                  {COLLECTIONS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Price LKR (blank = Upon Request)"
                  className="px-4 py-2.5 rounded-xl bg-white border border-[#C9BFA9] text-sm"
                />
              </div>
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short description..."
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C9BFA9] text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#173D30] text-white text-xs uppercase tracking-[0.16em] font-semibold"
              >
                <Plus className="w-4 h-4 text-[#E6CB96]" />
                Add Product
              </button>
            </form>

            {/* Quick Price Editor Table */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                  Edit Product Prices (Leave blank for “Price upon request”)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onResetProducts();
                    flashNotice('Catalog restored to default items');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#4A5952] hover:text-[#112A22]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Defaults
                </button>
              </div>

              {products.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-14 rounded-xl object-cover bg-[#EDE5D6] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-serif text-xl text-[#112A22] truncate">{p.name}</p>
                      <p className="text-xs text-[#4A5952]">
                        {p.categoryLabel} · SKU {p.sku}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <label className="text-xs text-[#4A5952]">LKR</label>
                    <input
                      type="number"
                      defaultValue={p.priceLKR ?? ''}
                      onBlur={(e) => {
                        handlePriceUpdate(p.id, e.target.value);
                        flashNotice(`Updated price for ${p.name}`);
                      }}
                      placeholder="Upon request"
                      className="w-36 px-3 py-2 rounded-xl bg-white border border-[#C9BFA9] text-sm text-[#112A22]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateProducts(products.filter((item) => item.id !== p.id));
                        flashNotice(`Removed ${p.name}`);
                      }}
                      aria-label={`Delete ${p.name}`}
                      className="p-2 rounded-full text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SETTINGS */}
        {tab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                Top Announcement Bar Text
              </p>
              <input
                type="text"
                value={announcement}
                onChange={(e) => onUpdateAnnouncement(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] text-sm"
              />
              <p className="text-xs text-[#4A5952]">Changes save automatically to your browser.</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                Change Studio Passcode
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={nextPasscode}
                  onChange={(e) => setNextPasscode(e.target.value)}
                  placeholder="New passcode (min 6 chars)"
                  className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (nextPasscode.trim().length < 6) return;
                    setStoredPasscode(nextPasscode.trim());
                    localStorage.setItem(PASSCODE_STORAGE_KEY, nextPasscode.trim());
                    setNextPasscode('');
                    flashNotice('Studio passcode updated');
                  }}
                  className="px-5 py-3 rounded-full bg-[#173D30] text-white text-xs font-semibold"
                >
                  Save
                </button>
              </div>
              <p className="text-xs text-[#4A5952]">
                Hidden shortcut: press <kbd className="px-1.5 py-0.5 bg-[#EDE5D6] rounded">Ctrl+Shift+M</kbd> or visit{' '}
                <code className="text-[#173D30]">/studio-admin</code>.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
