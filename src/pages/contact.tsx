import { useState, type FormEvent } from 'react';
import { ArrowLeft, Mail, PhoneCall, MapPin, Send, Check } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name && message) {
      setSubmitted(true);
    }
  };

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

      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Details */}
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h1 className="mt-2 font-display text-5xl italic text-[hsl(var(--accent))]">
              We’d love to hear from you.
            </h1>
            <p className="mt-4 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              Have a question about a product, need skin consultation advice, or want to check on an order? Reach out anytime.
            </p>

            <div className="mt-8 space-y-6 text-xs text-[hsl(var(--accent))]">
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--accent)/.08)] text-[hsl(var(--primary))]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Email Us</p>
                  <a href="mailto:hello@arbabskin.com" className="font-bold hover:underline">hello@arbabskin.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                  <PhoneCall size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">WhatsApp Support</p>
                  <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="font-bold hover:underline">
                    +92 300 1234567 (Mon–Sat, 9am–6pm)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--accent)/.08)] text-[hsl(var(--primary))]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Studio Location</p>
                  <p className="font-bold">Gulberg III, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                  <Check size={24} />
                </div>
                <h3 className="mt-4 font-display text-2xl italic text-[hsl(var(--accent))]">Message Sent</h3>
                <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  Thank you, {name}. We will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <h3 className="font-display text-2xl italic text-[hsl(var(--accent))]">Send a Message</h3>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Fatima Ahmed"
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 outline-none focus:border-[hsl(var(--primary))]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 outline-none focus:border-[hsl(var(--primary))]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="How can we help your skin today?"
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3.5 py-2.5 outline-none focus:border-[hsl(var(--primary))]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent))] py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] hover:bg-[hsl(var(--primary))]"
                >
                  <Send size={14} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
