import { useState, type FormEvent } from 'react';
import { db, formatPKR } from '@/lib/db';
import { Order } from '@/lib/types';
import { Search, Package, Truck, CheckCircle, Clock, ArrowLeft, PhoneCall, ShieldCheck, MapPin, Lock } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderNumInput, setOrderNumInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!orderNumInput || !phoneInput) return;

    const queryNum = orderNumInput.trim().toUpperCase().replace('#', '').replace('ASC-', '');
    const queryPhone = phoneInput.trim().replace(/[^0-9]/g, '');

    const orders = db.getOrders();
    const order = orders.find(o => {
      const numMatch = o.orderNumber.toUpperCase().replace('ASC-', '') === queryNum;
      const phoneMatch = o.customerPhone.replace(/[^0-9]/g, '').includes(queryPhone);
      return numMatch && phoneMatch;
    });

    setFoundOrder(order || null);
    setSearched(true);
  };

  // Demo shortcut for testing
  const handleFillDemo = (orderNum: string, phone: string) => {
    setOrderNumInput(orderNum);
    setPhoneInput(phone);
    const order = db.getOrders().find(o => o.orderNumber === orderNum);
    setFoundOrder(order || null);
    setSearched(true);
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

      <main className="mx-auto max-w-2xl px-4 py-12">
        <div className="text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[hsl(var(--accent)/.08)] text-[hsl(var(--accent))]">
            <ShieldCheck size={26} />
          </div>
          <p className="eyebrow mt-4">Secure Order Lookup</p>
          <h1 className="font-display text-4xl italic text-[hsl(var(--accent))]">
            Track Your Package
          </h1>
          <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
            Enter your Order Number and Mobile Phone to securely view your shipment status.
          </p>
        </div>

        {/* Secure Private Search Form */}
        <form onSubmit={handleSearch} className="mt-8 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm sm:p-8 space-y-4">
          <div className="flex items-center gap-2 rounded-xl bg-amber-50 p-3 font-mono text-[10px] text-amber-900 border border-amber-200">
            <Lock size={14} className="shrink-0 text-amber-700" />
            <span>Privacy Note: Order details are private. Both your Order ID and Phone Number are required.</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">
                Order Number *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. ASC-1001 or 1001"
                value={orderNumInput}
                onChange={e => setOrderNumInput(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-[hsl(var(--border))] bg-transparent px-4 py-3 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">
                Mobile Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 0300-1234567"
                value={phoneInput}
                onChange={e => setPhoneInput(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-[hsl(var(--border))] bg-transparent px-4 py-3 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent))] py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] hover:bg-[hsl(var(--primary))]"
          >
            <Search size={15} /> Track My Order
          </button>

          {/* Quick Demo Fill Buttons for Testing */}
          <div className="pt-2 text-center">
            <p className="font-mono text-[9px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
              Testing Shortcuts:
            </p>
            <div className="mt-1.5 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => handleFillDemo('ASC-1001', '0300-1234567')}
                className="rounded-full border border-[hsl(var(--border))] px-3 py-1 font-mono text-[9px] text-[hsl(var(--accent))] hover:bg-[hsl(var(--muted))]"
              >
                Fill Order #ASC-1001
              </button>
              <button
                type="button"
                onClick={() => handleFillDemo('ASC-1002', '0321-9876543')}
                className="rounded-full border border-[hsl(var(--border))] px-3 py-1 font-mono text-[9px] text-[hsl(var(--accent))] hover:bg-[hsl(var(--muted))]"
              >
                Fill Order #ASC-1002
              </button>
            </div>
          </div>
        </form>

        {/* Results Display */}
        {searched && (
          <div className="mt-8">
            {foundOrder ? (
              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-lg sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[hsl(var(--border))] pb-4">
                  <div>
                    <span className="font-mono text-base font-bold text-[hsl(var(--accent))]">
                      Order #{foundOrder.orderNumber}
                    </span>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      Placed on {new Date(foundOrder.createdAt).toLocaleDateString('en-PK')} · Cash on Delivery
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1 font-mono text-[10px] font-bold ${
                      foundOrder.orderStatus === 'DELIVERED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : foundOrder.orderStatus === 'SHIPPED'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {foundOrder.orderStatus}
                  </span>
                </div>

                {/* 5-Step Courier Timeline */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))] mb-4">
                    Daraz Express Shipping Timeline
                  </p>
                  <div className="grid grid-cols-5 gap-1 text-center font-mono text-[9px] uppercase tracking-[.08em]">
                    <div className="flex flex-col items-center">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-800 font-bold">1</div>
                      <span className="mt-1.5 font-bold text-emerald-800">Placed</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-800 font-bold">2</div>
                      <span className="mt-1.5 font-bold text-emerald-800">Packed</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className={`grid h-8 w-8 place-items-center rounded-full font-bold ${
                        foundOrder.orderStatus === 'SHIPPED' || foundOrder.orderStatus === 'DELIVERED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-400'
                      }`}>3</div>
                      <span className={`mt-1.5 font-bold ${
                        foundOrder.orderStatus === 'SHIPPED' || foundOrder.orderStatus === 'DELIVERED'
                          ? 'text-blue-800'
                          : 'text-gray-400'
                      }`}>Handed to TCS</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className={`grid h-8 w-8 place-items-center rounded-full font-bold ${
                        foundOrder.orderStatus === 'SHIPPED' || foundOrder.orderStatus === 'DELIVERED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-400'
                      }`}>4</div>
                      <span className={`mt-1.5 font-bold ${
                        foundOrder.orderStatus === 'SHIPPED' || foundOrder.orderStatus === 'DELIVERED'
                          ? 'text-blue-800'
                          : 'text-gray-400'
                      }`}>Out for Delivery</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className={`grid h-8 w-8 place-items-center rounded-full font-bold ${
                        foundOrder.orderStatus === 'DELIVERED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-gray-100 text-gray-400'
                      }`}>5</div>
                      <span className={`mt-1.5 font-bold ${
                        foundOrder.orderStatus === 'DELIVERED' ? 'text-emerald-800' : 'text-gray-400'
                      }`}>Delivered</span>
                    </div>
                  </div>
                </div>

                {/* Package Items & Address */}
                <div className="border-t border-[hsl(var(--border))] pt-5 text-xs text-[hsl(var(--accent))] space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))] flex items-center gap-1">
                    <MapPin size={13} /> Destination Address ({foundOrder.city})
                  </p>
                  <p className="font-bold">{foundOrder.customerName} ({foundOrder.customerPhone})</p>
                  <p className="text-[hsl(var(--muted-foreground))]">{foundOrder.address}, {foundOrder.city}</p>

                  <div className="mt-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))] mb-2">Package Contents</p>
                    <ul className="space-y-1">
                      {foundOrder.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between font-mono text-xs">
                          <span>{item.name} ({item.size}) × {item.quantity}</span>
                          <span>{formatPKR(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-[hsl(var(--border))] pt-2 font-mono text-xs font-bold text-[hsl(var(--primary))]">
                      <span>Total Amount to Pay Courier:</span>
                      <span>{formatPKR(foundOrder.totalAmount)}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/923001234567?text=Hi%20Arbab%20Skin%20Care,%20I%20want%20an%20update%20on%20my%20order%20%23${foundOrder.orderNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-emerald-600 bg-emerald-50 py-3 font-mono text-[10px] uppercase tracking-[.15em] text-emerald-800"
                >
                  <PhoneCall size={14} /> Contact Courier Support on WhatsApp
                </a>
              </div>
            ) : (
              <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-center text-xs text-amber-900">
                <p className="font-mono font-bold uppercase tracking-[.14em]">Order Not Found or Details Incorrect</p>
                <p className="mt-1 text-amber-800">
                  Please verify your Order Number (e.g. `ASC-1001`) and the matching phone number used at checkout.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
