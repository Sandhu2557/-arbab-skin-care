import { useState, type FormEvent } from 'react';
import { Product, PaymentMethod } from '@/lib/types';
import { db, formatPKR } from '@/lib/db';
import { X, Check, Truck, CreditCard, ShieldCheck, ArrowRight, PhoneCall, Wallet } from 'lucide-react';

interface CheckoutModalProps {
  items: Product[];
  onClose: () => void;
  onSuccess: () => void;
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
  'Gujranwala',
  'Hyderabad',
  'Abbottabad',
  'Other City'
];

export function CheckoutModal({ items, onClose, onSuccess }: CheckoutModalProps) {
  const [step, setStep] = useState<'FORM' | 'SUCCESS'>('FORM');
  const [placedOrderNum, setPlacedOrderNum] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [walletPhone, setWalletPhone] = useState('');
  const [walletTxnId, setWalletTxnId] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Group items by product ID with quantity
  const groupedMap = items.reduce<Record<string, { product: Product; count: number }>>((acc, item) => {
    if (!acc[item.id]) {
      acc[item.id] = { product: item, count: 0 };
    }
    acc[item.id].count += 1;
    return acc;
  }, {});

  const groupedItems = Object.values(groupedMap);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !city) {
      alert('Please complete all required delivery fields.');
      return;
    }

    const isWallet = paymentMethod === 'JAZZCASH' || paymentMethod === 'EASYPAISA';
    if (isWallet && !walletPhone) {
      alert(`Please enter your ${paymentMethod === 'JAZZCASH' ? 'JazzCash' : 'Easypaisa'} mobile number.`);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderItems = groupedItems.map(g => ({
        productId: g.product.id,
        name: g.product.name,
        price: g.product.price,
        quantity: g.count,
        size: g.product.size,
        image: g.product.image
      }));

      const newOrder = db.createOrder({
        customerName: name,
        customerEmail: email || 'customer@arbabskin.com',
        customerPhone: phone,
        address,
        city,
        postalCode,
        items: orderItems,
        totalAmount: total,
        paymentMethod,
        paymentStatus: paymentMethod === 'CARD' ? 'PAID' : 'PENDING',
        paymentRef: isWallet ? `${walletPhone}${walletTxnId ? ' / TID ' + walletTxnId : ''}` : undefined,
        orderStatus: 'PENDING',
        notes
      });

      setPlacedOrderNum(newOrder.orderNumber);
      setIsSubmitting(false);
      setStep('SUCCESS');
      onSuccess();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[hsl(var(--accent)/.45)] backdrop-blur-md" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[hsl(var(--background))] p-6 shadow-2xl border border-[hsl(var(--border))] sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--accent))] transition-colors hover:bg-[hsl(var(--muted))]"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {step === 'FORM' ? (
          <div>
            <div className="border-b border-[hsl(var(--border))] pb-4">
              <p className="eyebrow">Checkout</p>
              <h2 className="font-display text-3xl italic text-[hsl(var(--accent))]">
                Complete Your Order
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Order Summary */}
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">
                  Order Summary ({items.length} items)
                </p>
                <div className="mt-3 divide-y divide-[hsl(var(--border))]">
                  {groupedItems.map(({ product, count }) => (
                    <div key={product.id} className="flex items-center justify-between py-2 text-xs">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt="" className={`h-10 w-10 rounded-lg object-cover ${product.tint}`} />
                        <div>
                          <p className="font-display text-sm italic font-medium text-[hsl(var(--accent))]">
                            {product.name} × {count}
                          </p>
                          <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                            {product.size}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono font-medium text-[hsl(var(--accent))]">
                        {formatPKR(product.price * count)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between border-t border-[hsl(var(--border))] pt-3 font-mono text-xs uppercase tracking-[.14em] text-[hsl(var(--accent))]">
                  <span>Total Payable</span>
                  <span className="text-sm font-bold text-[hsl(var(--primary))]">{formatPKR(total)}</span>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">
                  1. Delivery Details
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fatima Ahmed"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                      Mobile Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0300-1234567"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                      City *
                    </label>
                    <select
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                    >
                      {PAKISTAN_CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                    Street Address / House No. / Area *
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="House/Apartment #, Street, Sector or Area"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                  />
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">
                  2. Payment Method
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    onClick={() => setPaymentMethod('COD')}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] ring-1 ring-[hsl(var(--primary))]'
                        : 'border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/.4)]'
                    }`}
                  >
                    <input type="radio" name="payment" checked={paymentMethod === 'COD'} readOnly className="sr-only" />
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                      <Truck size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-[hsl(var(--accent))]">Cash on Delivery</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Pay upon receiving order</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('CARD')}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
                      paymentMethod === 'CARD'
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] ring-1 ring-[hsl(var(--primary))]'
                        : 'border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/.4)]'
                    }`}
                  >
                    <input type="radio" name="payment" checked={paymentMethod === 'CARD'} readOnly className="sr-only" />
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-sky-100 text-sky-800">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-[hsl(var(--accent))]">Credit / Debit Card</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Pay securely via Stripe</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('JAZZCASH')}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
                      paymentMethod === 'JAZZCASH'
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] ring-1 ring-[hsl(var(--primary))]'
                        : 'border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/.4)]'
                    }`}
                  >
                    <input type="radio" name="payment" checked={paymentMethod === 'JAZZCASH'} readOnly className="sr-only" />
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-800">
                      <Wallet size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-[hsl(var(--accent))]">JazzCash</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Pay instantly via JazzCash Wallet</p>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('EASYPAISA')}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
                      paymentMethod === 'EASYPAISA'
                        ? 'border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] ring-1 ring-[hsl(var(--primary))]'
                        : 'border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/.4)]'
                    }`}
                  >
                    <input type="radio" name="payment" checked={paymentMethod === 'EASYPAISA'} readOnly className="sr-only" />
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-violet-800">
                      <Wallet size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-bold text-[hsl(var(--accent))]">Easypaisa</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Pay instantly via Easypaisa Wallet</p>
                    </div>
                  </label>
                </div>

                {/* Wallet payment instructions + inputs */}
                {(paymentMethod === 'JAZZCASH' || paymentMethod === 'EASYPAISA') && (
                  <div className="mt-4 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 space-y-4">
                    <div className={`flex items-center gap-2 rounded-xl p-3 font-mono text-[10px] border ${
                      paymentMethod === 'JAZZCASH' ? 'bg-rose-50 text-rose-900 border-rose-200' : 'bg-violet-50 text-violet-900 border-violet-200'
                    }`}>
                      <ShieldCheck size={14} className="shrink-0" />
                      <span>
                        Transfer {formatPKR(total)} to our {paymentMethod === 'JAZZCASH' ? 'JazzCash' : 'Easypaisa'} account{' '}
                        <strong>0300-1234567 (Arbab Skin Care)</strong>, then enter your wallet number & transaction ID below.
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                          Your {paymentMethod === 'JAZZCASH' ? 'JazzCash' : 'Easypaisa'} Mobile Number *
                        </label>
                        <input
                          type="tel"
                          placeholder="0300-1234567"
                          value={walletPhone}
                          onChange={e => setWalletPhone(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))]">
                          Transaction ID (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 0123456789"
                          value={walletTxnId}
                          onChange={e => setWalletTxnId(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[hsl(var(--primary))] py-4 font-mono text-[11px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
              >
                {isSubmitting
                  ? 'Processing Order...'
                  : paymentMethod === 'COD'
                  ? `Place Order · ${formatPKR(total)} (Cash on Delivery)`
                  : paymentMethod === 'CARD'
                  ? `Proceed to Card Payment · ${formatPKR(total)}`
                  : `Place Order · ${formatPKR(total)} (${paymentMethod === 'JAZZCASH' ? 'JazzCash' : 'Easypaisa'})`}
              </button>
            </form>
          </div>
        ) : (
          /* Order Confirmation Screen */
          <div className="py-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-800">
              <ShieldCheck size={32} />
            </div>

            <p className="eyebrow mt-5">Thank you for your order</p>
            <h2 className="font-display text-4xl italic text-[hsl(var(--accent))]">
              Order Confirmed!
            </h2>
            <p className="mt-2 font-mono text-sm font-bold text-[hsl(var(--primary))]">
              Order Number: #{placedOrderNum}
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 text-left text-xs text-[hsl(var(--accent))]">
              <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">
                Delivery Details
              </p>
              <p className="mt-1 font-bold">{name} ({phone})</p>
              <p className="text-[hsl(var(--muted-foreground))]">{address}, {city}</p>
              
              <div className="mt-4 flex items-center justify-between border-t border-[hsl(var(--border))] pt-3 font-mono">
                <span>Payment: <strong>{paymentMethod === 'COD' ? 'Cash on Delivery' : paymentMethod === 'CARD' ? 'Card Paid' : paymentMethod === 'JAZZCASH' ? 'JazzCash' : 'Easypaisa'}</strong></span>
                <span className="font-bold text-[hsl(var(--primary))]">{formatPKR(total)}</span>
              </div>
              {(paymentMethod === 'JAZZCASH' || paymentMethod === 'EASYPAISA') && walletPhone && (
                <p className="mt-3 text-[10px] text-[hsl(var(--muted-foreground))]">
                  Wallet: {walletPhone}{walletTxnId ? ` · TID ${walletTxnId}` : ''} — we will verify your transfer before dispatching.
                </p>
              )}
            </div>

            <p className="mt-6 text-xs text-[hsl(var(--muted-foreground))]">
              Your order has been saved. We will dispatch it via courier within 24 hours. Estimated delivery: 2–4 business days.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={onClose}
                className="rounded-full bg-[hsl(var(--accent))] px-6 py-3 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--background))]"
              >
                Back to Shop
              </button>
              <a
                href={`https://wa.me/923001234567?text=Hi%20Arbab%20Skin%20Care,%20I%20have%20a%20question%20about%20my%20order%20%23${placedOrderNum}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600 bg-emerald-50 px-6 py-3 font-mono text-[10px] uppercase tracking-[.16em] text-emerald-800"
              >
                <PhoneCall size={14} /> WhatsApp Support
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
