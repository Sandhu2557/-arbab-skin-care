import { ArrowUpRight, Minus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { formatPKR } from '@/lib/db';
import { Product } from '@/lib/types';

export function CartDrawer({
  items,
  onClose,
  onRemove,
  onClear,
  onProceedCheckout
}: {
  items: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onProceedCheckout: () => void;
}) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const freeShippingThreshold = 3500;
  const amountLeftForFreeShipping = Math.max(0, freeShippingThreshold - total);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button data-testid="button-cart-overlay" className="absolute inset-0 cursor-default bg-[hsl(var(--accent)/.35)] backdrop-blur-sm" aria-label="Close shopping bag" onClick={onClose} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-[hsl(var(--background))] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-5">
          <div><p className="eyebrow">Your ritual</p><h2 className="mt-1 font-display text-3xl italic text-[hsl(var(--accent))]">Shopping bag</h2></div>
          <button data-testid="button-close-cart" onClick={onClose} className="rounded-full border border-[hsl(var(--border))] p-2" aria-label="Close shopping bag"><X size={18} /></button>
        </div>

        <div className="mt-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3">
          <p className="font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--accent))]">
            {amountLeftForFreeShipping === 0
              ? '🎉 You unlocked FREE Express Shipping!'
              : `Add ${formatPKR(amountLeftForFreeShipping)} more for FREE Express Shipping!`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[hsl(var(--border))]">
            <div
              className="h-full bg-[hsl(var(--primary))] transition-all duration-500"
              style={{ width: `${Math.min(100, (total / freeShippingThreshold) * 100)}%` }}
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div data-testid="status-cart-empty" className="flex flex-1 flex-col items-center justify-center text-center">
            <ShoppingBag size={28} strokeWidth={1.2} className="text-[hsl(var(--primary))]" />
            <p className="mt-5 font-display text-2xl italic text-[hsl(var(--accent))]">Your bag is waiting.</p>
            <p className="mt-2 max-w-[220px] text-sm leading-6 text-[hsl(var(--muted-foreground))]">Add something lovely to begin your ritual.</p>
            <button data-testid="button-cart-keep-shopping" onClick={onClose} className="mt-7 rounded-full bg-[hsl(var(--accent))] px-5 py-3 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--background))]">Keep shopping</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-auto py-5">
              {items.map((item, idx) => (
                <div data-testid={`row-cart-${item.id}`} key={`${item.id}-${idx}`} className="flex gap-4 border-b border-[hsl(var(--border))] py-4 first:pt-0">
                  <img src={item.image} alt="" className={`h-20 w-20 object-cover ${item.tint}`} />
                  <div className="flex flex-1 items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-xl italic text-[hsl(var(--accent))]">{item.name}</p>
                      <p className="mt-1 font-mono text-[10px] font-bold text-[hsl(var(--primary))]">{formatPKR(item.price)}</p>
                    </div>
                    <button data-testid={`button-remove-${item.id}`} onClick={() => onRemove(item.id)} className="p-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]" aria-label={`Remove ${item.name}`}><Minus size={15} /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[hsl(var(--border))] pt-5">
              <div className="flex items-center gap-2 mb-3 rounded-xl bg-emerald-50 p-2.5 font-mono text-[10px] text-emerald-800 border border-emerald-200">
                <ShieldCheck size={16} /> Cash on Delivery Available across Pakistan
              </div>

              <div className="flex justify-between font-mono text-xs uppercase tracking-[.12em] text-[hsl(var(--accent))]">
                <span>Estimated total</span>
                <span className="font-bold text-[hsl(var(--primary))]">{formatPKR(total)}</span>
              </div>

              <button
                data-testid="button-cart-checkout"
                onClick={onProceedCheckout}
                className="mt-5 w-full rounded-full bg-[hsl(var(--primary))] py-4 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-0.5"
              >
                Proceed to Checkout <ArrowUpRight className="ml-2 inline" size={14} />
              </button>

              <button data-testid="button-cart-clear" onClick={onClear} className="mt-4 w-full font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]">Clear bag</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
