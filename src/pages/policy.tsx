import { ArrowLeft, Shield, Truck, RotateCcw } from 'lucide-react';

export default function PolicyPage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      {/* Header Bar */}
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

      <main className="mx-auto max-w-3xl px-4 py-16 space-y-12">
        <div>
          <p className="eyebrow">Customer Care</p>
          <h1 className="font-display text-5xl italic text-[hsl(var(--accent))]">
            Shipping, Returns & Privacy
          </h1>
          <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
            Last updated: February 2025 · Arbab Skin Care Pakistan
          </p>
        </div>

        {/* Shipping Policy */}
        <section className="space-y-4 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Truck size={20} className="text-[hsl(var(--primary))]" />
            <h2 className="font-display text-2xl italic text-[hsl(var(--accent))]">1. Shipping Policy (Pakistan)</h2>
          </div>
          <div className="space-y-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
            <p><strong>Dispatch Time:</strong> All orders placed before 2:00 PM PST are processed and dispatched the same business day via courier (TCS, Leopards, or M&P).</p>
            <p><strong>Delivery Timelines:</strong> 2 to 4 business days for major cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad). 3 to 5 business days for other regions.</p>
            <p><strong>Shipping Charges:</strong> Free shipping across Pakistan on orders over Rs. 3,500. Flat shipping fee of Rs. 200 applies to orders below Rs. 3,500.</p>
            <p><strong>Cash on Delivery (COD):</strong> Please keep the exact cash amount ready for courier collection upon arrival.</p>
          </div>
        </section>

        {/* Returns Policy */}
        <section className="space-y-4 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <RotateCcw size={20} className="text-[hsl(var(--primary))]" />
            <h2 className="font-display text-2xl italic text-[hsl(var(--accent))]">2. 7-Day Return & Replacement Guarantee</h2>
          </div>
          <div className="space-y-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
            <p>We want you to be completely satisfied with your skincare ritual. If a product arrives damaged or causes an adverse reaction, you may request a free replacement or refund within 7 days of delivery.</p>
            <p>To initiate a return, contact us on WhatsApp at <strong>+92 300 1234567</strong> or email <strong>hello@arbabskin.com</strong> with your Order Number (`#ASC-XXXX`).</p>
          </div>
        </section>

        {/* Privacy Policy */}
        <section className="space-y-4 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-[hsl(var(--primary))]" />
            <h2 className="font-display text-2xl italic text-[hsl(var(--accent))]">3. Privacy Policy</h2>
          </div>
          <div className="space-y-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
            <p>We strictly protect your personal information. Your phone number, address, and email are solely used for courier dispatch and order updates. We never share or sell customer data to third parties.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
