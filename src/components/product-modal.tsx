import { useState } from 'react';
import { Product } from '@/lib/types';
import { formatPKR } from '@/lib/db';
import {
  X,
  Check,
  Plus,
  Minus,
  Leaf,
  Droplets,
  Sparkles,
  Truck,
  ShieldCheck,
  RotateCcw,
  Star,
  MessageCircle,
  Zap,
  Building
} from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
}

const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala'
];

export function ProductModal({ product, onClose, onAddToCart, onBuyNow }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Lahore');
  const [qaInput, setQaInput] = useState('');
  const [qaSuccess, setQaSuccess] = useState(false);

  if (!product) return null;

  const isOutOfStock = product.stockCount <= 0;

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    onBuyNow(product, quantity);
  };

  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaInput.trim()) return;
    setQaSuccess(true);
    setTimeout(() => {
      setQaInput('');
      setQaSuccess(false);
    }, 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-[hsl(var(--accent)/.45)] backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[hsl(var(--background))] p-6 shadow-2xl border border-[hsl(var(--border))] sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--muted))]"
        >
          <X size={18} />
        </button>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Product Photo & Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className={`relative aspect-square overflow-hidden rounded-3xl ${product.tint} p-4`}>
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover mix-blend-multiply transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute left-4 top-4 rounded-full bg-[hsl(var(--background)/.85)] px-3 py-1 font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--accent))] backdrop-blur-sm">
                {product.kind}
              </div>
              {isOutOfStock && (
                <div className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 font-mono text-[9px] uppercase tracking-[.15em] text-white">
                  Sold Out
                </div>
              )}
            </div>

            {/* Daraz Seller & Trust Badges */}
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-xs space-y-2.5">
              <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-2 font-mono">
                <span className="font-bold text-[hsl(var(--accent))] flex items-center gap-1">
                  <ShieldCheck size={14} className="text-emerald-700" /> Official Arbab Store
                </span>
                <span className="text-[10px] text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                  98% Rating
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] text-[hsl(var(--accent))] font-mono">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[hsl(var(--primary))]" /> 100% Authentic
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw size={13} className="text-[hsl(var(--primary))]" /> 7 Days Returns
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck size={13} className="text-[hsl(var(--primary))]" /> Cash on Delivery
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[hsl(var(--primary))]" /> Fresh Small Batch
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: PDP Details & Buy Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="eyebrow">{product.size}</p>
              <h2 className="font-display text-4xl italic text-[hsl(var(--accent))]">
                {product.name}
              </h2>

              {/* Star Rating Breakdown Header */}
              <div className="mt-2 flex items-center gap-2 text-xs">
                <div className="flex text-amber-500">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} size={15} fill={i < Math.floor(product.rating || 5) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="font-mono font-bold text-[hsl(var(--accent))]">
                  {product.rating || 4.9} / 5.0
                </span>
                <span className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                  ({product.reviewCount || 48} Ratings & Reviews)
                </span>
              </div>

              <p className="mt-3 font-mono text-2xl font-bold text-[hsl(var(--primary))]">
                {formatPKR(product.price)}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                {product.description}
              </p>

              {/* Daraz Delivery Estimator by City */}
              <div className="mt-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--accent))] flex items-center gap-1">
                    <Truck size={13} className="text-[hsl(var(--primary))]" /> Delivery Estimator
                  </span>
                  <select
                    value={selectedCity}
                    onChange={e => setSelectedCity(e.target.value)}
                    className="rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-2 py-1 font-mono text-[10px] text-[hsl(var(--accent))]"
                  >
                    {PAKISTAN_CITIES.map(c => (
                      <option key={c} value={c}>Deliver to: {c}</option>
                    ))}
                  </select>
                </div>
                <p className="mt-2 text-[11px] text-[hsl(var(--accent))]">
                  Est. Delivery to <strong>{selectedCity}</strong>: 2 to 3 Business Days via TCS Express
                </p>
                <p className="text-[10px] text-[hsl(var(--muted-foreground))] mt-0.5">
                  Shipping: Rs. 199 or <strong>FREE</strong> on orders over Rs. 3,500
                </p>
              </div>

              {/* Skin Types */}
              {product.skinTypes && (
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--accent)/.7)]">
                    Suitable For
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {product.skinTypes.map(st => (
                      <span key={st} className="rounded-full bg-[hsl(var(--accent)/.06)] px-2.5 py-0.5 font-mono text-[9px] text-[hsl(var(--accent))]">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* How to Apply */}
              {product.howToUse && (
                <div className="mt-4 border-t border-[hsl(var(--border))] pt-3 text-xs">
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--accent))] flex items-center gap-1">
                    <Droplets size={13} className="text-[hsl(var(--primary))]" /> Directions for Use
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {product.howToUse}
                  </p>
                </div>
              )}

              {/* Star Rating Breakdown Bars */}
              <div className="mt-5 border-t border-[hsl(var(--border))] pt-3 text-xs space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--accent))]">
                  Rating Breakdown
                </p>
                <div className="space-y-1 font-mono text-[9px] text-[hsl(var(--muted-foreground))]">
                  <div className="flex items-center gap-2">
                    <span className="w-8">5 ★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[hsl(var(--border))]">
                      <div className="h-full bg-amber-500" style={{ width: '85%' }} />
                    </div>
                    <span className="w-8 text-right">85%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-8">4 ★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[hsl(var(--border))]">
                      <div className="h-full bg-amber-500" style={{ width: '12%' }} />
                    </div>
                    <span className="w-8 text-right">12%</span>
                  </div>
                </div>
              </div>

              {/* Customer Q&A Section */}
              <div className="mt-5 border-t border-[hsl(var(--border))] pt-3 text-xs">
                <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--accent))] flex items-center gap-1">
                  <MessageCircle size={13} className="text-[hsl(var(--primary))]" /> Customer Questions & Answers
                </p>
                
                <form onSubmit={handleAskQuestion} className="mt-2 flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask a question about this product..."
                    value={qaInput}
                    onChange={e => setQaInput(e.target.value)}
                    className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-1.5 text-xs text-[hsl(var(--accent))] outline-none"
                  />
                  <button type="submit" className="rounded-xl bg-[hsl(var(--accent))] px-3 py-1.5 font-mono text-[9px] uppercase text-[hsl(var(--background))]">
                    Ask
                  </button>
                </form>

                {qaSuccess && (
                  <p className="mt-1 text-[10px] text-emerald-700 font-mono">Question submitted! Our beauty advisor will respond shortly.</p>
                )}
              </div>
            </div>

            {/* Action Buttons: Quantity + Add to Bag + Daraz "Buy Now" */}
            <div className="mt-6 border-t border-[hsl(var(--border))] pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {/* Quantity Controls */}
                <div className="flex items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted)/.3)] p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isOutOfStock}
                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-[hsl(var(--background))] disabled:opacity-40"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center font-mono text-xs font-bold text-[hsl(var(--accent))]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    disabled={quantity >= product.stockCount || isOutOfStock}
                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-[hsl(var(--background))] disabled:opacity-40"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  onClick={handleAdd}
                  disabled={isOutOfStock || added}
                  className={`flex-1 rounded-full py-3.5 font-mono text-[10px] uppercase tracking-[.16em] transition-all ${
                    added
                      ? 'bg-emerald-700 text-white'
                      : isOutOfStock
                      ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                      : 'border border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]'
                  }`}
                >
                  {added ? 'Added to Bag' : 'Add to Bag'}
                </button>

                {/* DARAZ "BUY NOW" INSTANT CHECKOUT BUTTON */}
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[hsl(var(--primary))] py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] shadow-md hover:-translate-y-0.5 transition-transform disabled:opacity-50"
                >
                  <Zap size={14} fill="currentColor" /> Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
