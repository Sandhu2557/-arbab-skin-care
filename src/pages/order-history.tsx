import { useState, type FormEvent } from 'react';
import { useLocation } from 'wouter';
import { db, formatPKR } from '@/lib/db';
import { Order } from '@/lib/types';
import {
  Search,
  Package,
  ArrowLeft,
  PhoneCall,
  Lock,
  RotateCcw,
  Clock,
  CheckCircle,
  Truck,
  MapPin,
  ShoppingBag
} from 'lucide-react';

const STATUS_STYLES: Record<string, string> = {
  PENDING: 'bg-amber-100 text-amber-800',
  SHIPPED: 'bg-sky-100 text-sky-800',
  DELIVERED: 'bg-emerald-100 text-emerald-800',
  CANCELLED: 'bg-red-100 text-red-800'
};

const PAYMENT_LABELS: Record<string, string> = {
  COD: 'Cash on Delivery',
  CARD: 'Credit / Debit Card',
  JAZZCASH: 'JazzCash Wallet',
  EASYPAISA: 'Easypaisa'
};

export default function OrderHistoryPage() {
  const [, setLocation] = useLocation();
  const [phoneInput, setPhoneInput] = useState('');
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reordered, setReordered] = useState('');

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!phoneInput) return;
    const queryPhone = phoneInput.trim().replace(/[^0-9]/g, '');
    const found = db.getOrders().filter(o =>
      o.customerPhone.replace(/[^0-9]/g, '').includes(queryPhone)
    );
    setOrders(found);
    setSearched(true);
  };

  const handleReorder = (order: Order) => {
    const currentProducts = db.getProducts();
    const items: ReturnType<typeof db.getProductById>[] = [];

    order.items.forEach(item => {
      const prod = currentProducts.find(p => p.id === item.productId);
      if (prod && prod.stockCount > 0) {
        for (let i = 0; i < item.quantity; i++) {
          items.push(prod);
        }
      }
    });

    if (items.length === 0) {
      alert('Sorry, none of the items in this order are currently in stock.');
      return;
    }

    db.addToCart(items as any);
    sessionStorage.setItem('arbab_open_cart', '1');
    setReordered(order.orderNumber);
    window.setTimeout(() => {
      setLocation('/');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      {/* Top Header */}
      <header className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-6 py-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.18em] text-[hsl(var(--accent))] hover:text-[hsl(var(--primary))]">
            <ArrowLeft size={16} /> Back to Shop
          </a>
          <a href="/" className="font-display text-2xl italic leading-none text-[hsl(var(--accent))]">
            Arbab
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12">
        <div className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[hsl(var(--accent)/.08)] text-[hsl(var(--accent))]">
            <Package size={26} />
          </div>
          <p className="eyebrow mt-4">Your Orders</p>
          <h1 className="font-display text-4xl italic text-[hsl(var(--accent))]">
            Order History & Reorder
          </h1>
          <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
            Enter the mobile phone number you used at checkout to see all your orders and reorder your favourites.
          </p>
        </div>

        {/* Phone lookup */}
        <form onSubmit={handleSearch} className="mt-8 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm sm:p-8 space-y-4">
          <div className="flex items-center gap-2 rounded-xl bg-amber-50 p-3 font-mono text-[10px] text-amber-900 border border-amber-200">
            <Lock size={14} className="shrink-0 text-amber-700" />
            Private lookup — you can only see orders placed with your own phone number.
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
              Mobile Phone Number *
            </label>
            <input
              type="tel"
              required
              placeholder="0300-1234567"
              value={phoneInput}
              onChange={e => setPhoneInput(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3.5 py-3 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent))] py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] transition-transform hover:-translate-y-0.5"
          >
            <Search size={14} /> Find My Orders
          </button>
        </form>

        {/* Demo shortcut */}
        {!searched && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
            Test with:
            <button
              onClick={() => {
                setPhoneInput('0300-1234567');
                const found = db.getOrders().filter(o => o.customerPhone.replace(/[^0-9]/g, '').includes('03001234567'));
                setOrders(found);
                setSearched(true);
              }}
              className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/.05)]"
            >
              Fill Ayesha (0300-1234567)
            </button>
            <button
              onClick={() => {
                setPhoneInput('0321-9876543');
                const found = db.getOrders().filter(o => o.customerPhone.replace(/[^0-9]/g, '').includes('03219876543'));
                setOrders(found);
                setSearched(true);
              }}
              className="rounded-full border border-[hsl(var(--border))] px-3 py-1 text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/.05)]"
            >
              Fill Zainab (0321-9876543)
            </button>
          </div>
        )}

        {/* Results */}
        {searched && (
          <div className="mt-8 space-y-5">
            {reordered && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 font-mono text-xs text-emerald-800">
                ✅ Order {reordered} items added to your bag — taking you to the cart...
              </div>
            )}

            {orders.length === 0 ? (
              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-10 text-center">
                <ShoppingBag size={26} className="mx-auto text-[hsl(var(--primary))]" />
                <p className="mt-4 font-display text-2xl italic text-[hsl(var(--accent))]">
                  No orders found
                </p>
                <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  We couldn't find any orders for this phone number. Double-check the number you used at checkout.
                </p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm sm:p-6">
                  {/* Order header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[hsl(var(--border))] pb-4">
                    <div>
                      <p className="font-mono text-sm font-bold text-[hsl(var(--accent))]">
                        #{order.orderNumber}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                        <Clock size={11} />
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[.12em] ${STATUS_STYLES[order.orderStatus] || 'bg-gray-100 text-gray-700'}`}>
                        {order.orderStatus}
                      </span>
                      <span className="rounded-full bg-[hsl(var(--accent)/.08)] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-[.12em] text-[hsl(var(--accent))]">
                        {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="divide-y divide-[hsl(var(--border))]">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between py-3">
                        <div className="flex items-center gap-3">
                          <div className={`h-14 w-14 overflow-hidden rounded-xl bg-[hsl(var(--muted)/.4)]`}>
                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <p className="font-display text-base italic text-[hsl(var(--accent))]">
                              {item.name} × {item.quantity}
                            </p>
                            <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                              {item.size}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">
                          {formatPKR(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[hsl(var(--border))] pt-4">
                    <div className="flex items-center gap-4 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                      <span className="flex items-center gap-1">
                        <Truck size={12} /> {order.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {order.customerPhone}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[hsl(var(--primary))]">
                        {formatPKR(order.totalAmount)}
                      </span>
                      <button
                        onClick={() => handleReorder(order)}
                        className="flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--background))] transition-transform hover:-translate-y-0.5"
                      >
                        <RotateCcw size={14} /> Reorder
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Link back to tracking */}
        <div className="mt-10 text-center">
          <a href="/track-order" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] hover:text-[hsl(var(--primary))]">
            <CheckCircle size={14} /> Track a specific order instead
          </a>
        </div>
      </main>
    </div>
  );
}
