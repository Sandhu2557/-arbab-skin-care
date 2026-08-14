import { useState, type FormEvent } from 'react';
import { Product } from '@/lib/types';
import { db } from '@/lib/db';
import { X, Star, Check } from 'lucide-react';

interface ReviewModalProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function ReviewModal({ products, isOpen, onClose, onSuccess }: ReviewModalProps) {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || 'calm-oil');
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Lahore');
  const [skinType, setSkinType] = useState('Sensitive');
  const [quote, setQuote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !quote) return;

    const prod = products.find(p => p.id === selectedProductId) || products[0];

    db.addReview({
      productId: prod.id,
      productName: prod.name,
      name,
      rating,
      quote,
      skinType,
      city
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onSuccess();
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[hsl(var(--accent)/.4)] backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-2xl sm:p-8">
        <button onClick={onClose} className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--muted))]">
          <X size={18} />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-800">
              <Check size={28} />
            </div>
            <h3 className="mt-4 font-display text-3xl italic text-[hsl(var(--accent))]">Thank You!</h3>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Your review has been published.</p>
          </div>
        ) : (
          <div>
            <p className="eyebrow">Share Your Experience</p>
            <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Write a Review</h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                  Product Experienced
                </label>
                <select
                  value={selectedProductId}
                  onChange={e => setSelectedProductId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-xs text-[hsl(var(--accent))] outline-none"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.kind})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                  Your Rating
                </label>
                <div className="mt-1.5 flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-500 hover:scale-110 transition-transform"
                    >
                      <Star size={24} fill={star <= rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ayesha M."
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lahore"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                  Your Review / Experience *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="How does your skin feel? Tell us about your ritual..."
                  value={quote}
                  onChange={e => setQuote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[hsl(var(--accent))] py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] hover:bg-[hsl(var(--primary))]"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
