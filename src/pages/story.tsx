import { ArrowLeft, Leaf, Droplets, Sparkles, Heart } from 'lucide-react';

export default function StoryPage() {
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

      <main className="mx-auto max-w-3xl px-4 py-16">
        <p className="eyebrow text-center">Our Philosophy</p>
        <h1 className="mt-2 text-center font-display text-5xl italic text-[hsl(var(--accent))] sm:text-6xl">
          Skincare for your real life.
        </h1>

        <div className="mt-12 space-y-8 text-sm leading-relaxed text-[hsl(var(--accent)/.8)]">
          <div className="relative aspect-[1.8] overflow-hidden rounded-3xl bg-[#bec6a6]">
            <img src="/hero-still-life.png" alt="Arbab formulation still life" className="h-full w-full object-cover mix-blend-multiply" />
          </div>

          <h2 className="font-display text-3xl italic text-[hsl(var(--accent))]">
            Come back to your skin.
          </h2>
          <p>
            Arbab started in Lahore with a simple question: what if skincare felt less like fixing and more like listening?
          </p>
          <p>
            We make gentle, barrier-first formulas for the in-between moments — the first morning light, the quiet evening rinse, the exhale before bed. No urgency. No ten-step performance. Just pure botanical ingredients with a reason to be there.
          </p>

          <div className="grid gap-6 border-y border-[hsl(var(--border))] py-8 sm:grid-cols-3">
            <div>
              <Leaf size={20} className="text-[hsl(var(--primary))]" />
              <h3 className="mt-3 font-display text-xl italic text-[hsl(var(--accent))]">Botanical First</h3>
              <p className="mt-1 text-xs leading-normal text-[hsl(var(--muted-foreground))]">Cold-pressed plant oils, ceramides, and herbal extracts.</p>
            </div>
            <div>
              <Droplets size={20} className="text-[hsl(var(--primary))]" />
              <h3 className="mt-3 font-display text-xl italic text-[hsl(var(--accent))]">Barrier Priority</h3>
              <p className="mt-1 text-xs leading-normal text-[hsl(var(--muted-foreground))]">Designed to protect and replenish natural moisture balance.</p>
            </div>
            <div>
              <Heart size={20} className="text-[hsl(var(--primary))]" />
              <h3 className="mt-3 font-display text-xl italic text-[hsl(var(--accent))]">Crafted Locally</h3>
              <p className="mt-1 text-xs leading-normal text-[hsl(var(--muted-foreground))]">Fresh small batches made with care in Pakistan.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
