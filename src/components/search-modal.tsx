import { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { db, formatPKR } from '@/lib/db';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (isOpen) {
      setProducts(db.getProducts());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = products.filter(p => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.kind.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.skinTypes.some(st => st.toLowerCase().includes(q)) ||
      p.fullIngredients.some(ing => ing.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[hsl(var(--accent)/.4)] backdrop-blur-md" onClick={onClose} />
      
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] shadow-2xl">
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-[hsl(var(--border))] px-5 py-4">
          <Search size={20} className="text-[hsl(var(--muted-foreground))]" />
          <input
            type="text"
            autoFocus
            placeholder="Search products, ingredients, or skin concerns (e.g. acne, sensitive, rosehip)..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="ml-3 flex-1 bg-transparent text-sm text-[hsl(var(--accent))] outline-none placeholder:text-[hsl(var(--muted-foreground))]"
          />
          <button onClick={onClose} className="rounded-full p-1.5 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]">
            <X size={18} />
          </button>
        </div>

        {/* Popular Filter Tags */}
        <div className="flex flex-wrap gap-2 border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/.2)] px-5 py-3">
          <span className="font-mono text-[9px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))] flex items-center gap-1">
            <Sparkles size={11} /> Quick Filters:
          </span>
          {['Sensitive', 'Dry', 'Cleanser', 'Facial Oil', 'Ceramide', 'Rosehip'].map(tag => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-2.5 py-0.5 font-mono text-[9px] text-[hsl(var(--accent))] hover:border-[hsl(var(--primary))]"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results Grid */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {filteredProducts.length === 0 ? (
            <p className="py-8 text-center font-mono text-xs text-[hsl(var(--muted-foreground))]">
              No skincare products found matching "{query}". Try searching for "oil", "cream", or "cleanser".
            </p>
          ) : (
            <div className="divide-y divide-[hsl(var(--border))]">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="group flex cursor-pointer items-center justify-between py-3.5 transition-colors hover:bg-[hsl(var(--muted)/.3)] px-2 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <img src={product.image} alt="" className={`h-12 w-12 rounded-xl object-cover ${product.tint}`} />
                    <div>
                      <h4 className="font-display text-lg italic text-[hsl(var(--accent))] group-hover:text-[hsl(var(--primary))]">
                        {product.name}
                      </h4>
                      <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                        {product.kind} · {product.size}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">
                      {formatPKR(product.price)}
                    </span>
                    <ArrowRight size={15} className="text-[hsl(var(--muted-foreground))] transition-transform group-hover:translate-x-1 group-hover:text-[hsl(var(--primary))]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
