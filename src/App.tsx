import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Facebook,
  Flower2,
  Instagram,
  Leaf,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
  Youtube,
  Eye,
  ShieldCheck,
  Search,
  Star,
  MessageSquare,
  HelpCircle,
  Truck,
  Package
} from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import AdminPage from '@/pages/admin';
import TrackOrderPage from '@/pages/track-order';
import ContactPage from '@/pages/contact';
import StoryPage from '@/pages/story';
import PolicyPage from '@/pages/policy';
import ProductDetailPage from '@/pages/product-detail';
import { AnnouncementBar } from '@/components/announcement-bar';
import { SearchModal } from '@/components/search-modal';
import { SkinQuizModal } from '@/components/skin-quiz-modal';
import { ProductModal } from '@/components/product-modal';
import { CheckoutModal } from '@/components/checkout-modal';
import { ReviewModal } from '@/components/review-modal';
import { FAQAccordion } from '@/components/faq-accordion';
import { Route, Switch, useLocation, Link } from 'wouter';
import { Product, Review } from '@/lib/types';
import { db, formatPKR } from '@/lib/db';

const queryClient = new QueryClient();

const ingredients = [
  {
    title: 'Plant intelligence',
    text: 'Cold-pressed oils and botanical extracts chosen for what they do, never for the trend of the moment.',
    icon: Leaf,
  },
  {
    title: 'Barrier first',
    text: 'Every formula works with your skin’s own rhythm to replenish, soften, and protect its quiet balance.',
    icon: Droplets,
  },
  {
    title: 'Nothing to hide',
    text: 'Clear ingredient lists, considered concentrations, and no fragrance clouds between you and the formula.',
    icon: Sparkles,
  },
  {
    title: 'Small batch care',
    text: 'Made in thoughtful runs so every bottle reaches you fresh, traceable, and ready for its place on your shelf.',
    icon: Flower2,
  },
];

function Navbar({
  cartCount,
  onCart,
  onMenu,
  onOpenSearch
}: {
  cartCount: number;
  onCart: () => void;
  onMenu: () => void;
  onOpenSearch: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[hsl(var(--border)/.7)] bg-[hsl(var(--background)/.92)] backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button data-testid="button-mobile-menu" className="mr-3 rounded-full p-2 lg:hidden" aria-label="Open menu" onClick={onMenu}>
          <Menu size={21} strokeWidth={1.7} />
        </button>

        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[hsl(var(--accent))] text-[hsl(var(--background))] transition-transform group-hover:rotate-12">
            <span className="font-display text-xl italic leading-none">a</span>
          </span>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[.22em]">Arbab</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          <a data-testid="link-shop" className="nav-link" href="#shop">Shop</a>
          <a data-testid="link-collection" className="nav-link" href="#collection">Collection</a>
          <Link data-testid="link-about" className="nav-link" href="/story">Our Story</Link>
          <Link data-testid="link-track" className="nav-link" href="/track-order">Track Order</Link>
          <Link data-testid="link-contact" className="nav-link" href="/contact">Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 rounded-full p-2 text-sm transition-colors hover:text-[hsl(var(--primary))]"
            aria-label="Search products"
          >
            <Search size={20} strokeWidth={1.6} />
            <span className="hidden text-[11px] uppercase tracking-[.18em] sm:inline">Search</span>
          </button>

          <button data-testid="button-cart" onClick={onCart} className="relative flex items-center gap-2 rounded-full px-2 py-2 text-sm transition-colors hover:text-[hsl(var(--primary))]" aria-label={`Open cart, ${cartCount} items`}>
            <ShoppingBag size={20} strokeWidth={1.6} />
            <span className="hidden text-[11px] uppercase tracking-[.18em] sm:inline">Bag</span>
            <span data-testid="text-cart-count" className="grid h-5 min-w-5 place-items-center rounded-full bg-[hsl(var(--primary))] px-1 font-mono text-[10px] text-[hsl(var(--primary-foreground))]">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[hsl(var(--accent))] p-6 text-[hsl(var(--background))] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="flex items-center justify-between">
        <Link href="/" onClick={onClose} className="font-mono text-xs font-bold uppercase tracking-[.22em]">Arbab</Link>
        <button data-testid="button-close-mobile-menu" onClick={onClose} className="rounded-full border border-[hsl(var(--background)/.35)] p-2" aria-label="Close menu"><X size={20} /></button>
      </div>
      <nav className="mt-16 flex flex-col gap-5" aria-label="Mobile navigation links">
        <a href="#shop" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Shop</a>
        <a href="#collection" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Collection</a>
        <Link href="/story" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Our Story</Link>
        <Link href="/track-order" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Track Order</Link>
        <Link href="/contact" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Contact Us</Link>
        <Link href="/policy" onClick={onClose} className="font-display text-5xl italic leading-none hover:opacity-60">Policies</Link>
      </nav>
      <p className="absolute bottom-8 left-6 font-mono text-[10px] uppercase tracking-[.18em] opacity-70">Skincare for your real life</p>
    </div>
  );
}

function Hero({ onOpenQuiz }: { onOpenQuiz: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[hsl(var(--border))] bg-[#e8c5ac]">
      <div className="mx-auto grid min-h-[640px] max-w-[1440px] lg:grid-cols-[.78fr_1.22fr]">
        <div className="relative z-10 flex flex-col justify-between px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="reveal flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent))]">
            <span className="h-px w-8 bg-[hsl(var(--accent)/.5)]" /> Plant-powered, people-minded
          </div>
          <div className="max-w-[540px] pb-5 pt-20 lg:pb-10 lg:pt-16">
            <p className="reveal reveal-delay-1 mb-4 font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent)/.7)]">A slower kind of skincare</p>
            <h1 data-testid="text-hero-title" className="reveal reveal-delay-1 font-display text-[clamp(4rem,8vw,8.5rem)] leading-[.84] tracking-[-.05em] text-[hsl(var(--accent))]">Come back<br /><em>to your skin.</em></h1>
            <p className="reveal reveal-delay-2 mt-6 max-w-[350px] text-sm leading-6 text-[hsl(var(--accent)/.78)]">A small, considered collection for the daily ritual of being in your body.</p>
            
            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-4">
              <a data-testid="link-shop-now" href="#collection" className="inline-flex items-center gap-3 rounded-full bg-[hsl(var(--accent))] px-6 py-3.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] transition-transform hover:-translate-y-1">
                Shop now <ArrowUpRight size={15} strokeWidth={1.8} />
              </a>
              
              <button
                onClick={onOpenQuiz}
                className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--accent))] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]"
              >
                <Sparkles size={14} /> Take Skin Quiz
              </button>
            </div>
          </div>

          <div className="reveal reveal-delay-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent)/.6)]">
            <span className="flex items-center gap-2"><Truck size={14} /> Cash on Delivery across Pakistan</span>
            <Link href="/track-order" className="flex items-center gap-1 text-[hsl(var(--primary))] hover:underline font-bold">
              <Package size={13} /> Track Order
            </Link>
          </div>
        </div>

        <div className="relative min-h-[430px] overflow-hidden lg:min-h-0">
          <img data-testid="img-hero" src="/hero-still-life.png" alt="Arbab skincare bottles in warm morning light" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#e8c5ac] via-transparent to-transparent lg:w-1/3" />
          <div className="absolute bottom-7 right-7 rounded-full border border-[hsl(var(--background)/.65)] bg-[hsl(var(--background)/.18)] px-4 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--background))] backdrop-blur-sm">The daily ritual</div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd
}: {
  product: Product;
  onAdd: (product: Product) => void;
}) {
  const [, setLocation] = useLocation();
  const isOutOfStock = product.stockCount <= 0;

  return (
    <article
      data-testid={`card-product-${product.id}`}
      className="group cursor-pointer"
      onClick={() => setLocation(`/product/${product.id}`)}
    >
      <div className={`relative aspect-[.92] overflow-hidden ${product.tint}`}>
        <img data-testid={`img-product-${product.id}`} src={product.image} alt={product.name} className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.05]" />
        <div className="absolute left-4 top-4 rounded-full bg-[hsl(var(--background)/.8)] px-3 py-1 font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--accent))] backdrop-blur-sm">{product.kind}</div>
        
        {isOutOfStock && (
          <div className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 font-mono text-[9px] uppercase tracking-[.15em] text-white">
            Sold Out
          </div>
        )}

        <div className="absolute bottom-4 right-4 flex gap-2">
          <Link
            href={`/product/${product.id}`}
            onClick={(e) => e.stopPropagation()}
            aria-label={`View details for ${product.name}`}
            className="grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white/90 text-[hsl(var(--accent))] opacity-0 shadow-md transition-all duration-300 hover:bg-white group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye size={17} strokeWidth={1.5} />
          </Link>

          <button
            data-testid={`button-add-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              if (!isOutOfStock) onAdd(product);
            }}
            disabled={isOutOfStock}
            aria-label={`Add ${product.name} to bag`}
            className="grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-[hsl(var(--accent))] text-[hsl(var(--background))] opacity-0 shadow-md transition-all duration-300 hover:bg-[hsl(var(--primary))] group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            <Plus size={19} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between gap-2">
          <h3 data-testid={`text-product-name-${product.id}`} className="font-display text-2xl italic text-[hsl(var(--accent))] group-hover:text-[hsl(var(--primary))]">{product.name}</h3>
          <span data-testid={`text-product-price-${product.id}`} className="font-mono text-xs font-bold text-[hsl(var(--accent))]">
            {formatPKR(product.price)}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1 text-[11px] text-amber-500">
          <div className="flex">
            {Array(5).fill(0).map((_, i) => (
              <Star key={i} size={11} fill={i < Math.floor(product.rating || 5) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span className="font-mono text-[9px] text-[hsl(var(--muted-foreground))]">
            ({product.reviewCount || 42})
          </span>
        </div>

        <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))] line-clamp-2">{product.description}</p>
        <span className="mt-2 block font-mono text-[9px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">{product.size}</span>
      </div>
    </article>
  );
}

function Collection({
  products,
  onAdd,
  onOpenQuiz
}: {
  products: Product[];
  onAdd: (product: Product) => void;
  onOpenQuiz: () => void;
}) {
  return (
    <section id="collection" className="bg-[hsl(var(--background))] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="mt-3 max-w-[500px] font-display text-5xl leading-[.93] tracking-[-.03em] text-[hsl(var(--accent))] sm:text-6xl">Less noise.<br /><em>More ritual.</em></h2>
          </div>
          
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-[260px] text-sm leading-6 text-[hsl(var(--muted-foreground))]">Considered botanical skincare crafted for daily skin health.</p>
            <button
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--accent))] px-4 py-2 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]"
            >
              <Sparkles size={12} /> Unsure? Find Your Routine
            </button>
          </div>
        </div>

        <div id="shop" className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="about" className="bg-[hsl(var(--accent))] px-5 py-24 text-[hsl(var(--background))] sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div className="relative order-2 aspect-[.88] overflow-hidden bg-[#bec6a6] lg:order-1">
          <img src="/product-wash.png" alt="Arbab cleanser resting on linen" className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 hover:scale-105" />
          <div className="absolute bottom-5 left-5 font-mono text-[9px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">Formulated slowly</div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow text-[hsl(var(--background)/.6)]">Why Arbab</p>
          <h2 className="mt-5 font-display text-5xl leading-[.9] tracking-[-.04em] sm:text-7xl">Your skin is<br /><em>not a problem.</em></h2>
          <div className="mt-9 max-w-[470px] space-y-5 text-sm leading-7 text-[hsl(var(--background)/.72)]">
            <p>Arbab started with a simple question: what if skincare felt less like fixing and more like listening?</p>
            <p>We make gentle, effective formulas for the in-between moments — the first light, the last rinse, the exhale before bed. No urgency. No ten-step performance. Just ingredients with a reason to be there.</p>
          </div>
          <Link data-testid="link-read-story" href="/story" className="mt-9 inline-flex items-center gap-3 border-b border-[hsl(var(--background)/.5)] pb-2 font-mono text-[10px] uppercase tracking-[.18em] transition-colors hover:border-[hsl(var(--background))]">Read our full philosophy <ArrowUpRight size={14} /></Link>
        </div>
      </div>
    </section>
  );
}

function IngredientsSection() {
  return (
    <section id="ingredients" className="bg-[#d8dfc4] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="eyebrow text-[hsl(var(--accent)/.65)]">The good stuff</p>
            <h2 className="mt-4 max-w-[420px] font-display text-5xl leading-[.9] tracking-[-.04em] text-[hsl(var(--accent))] sm:text-6xl">A little<br /><em>thought goes far.</em></h2>
          </div>
          <div className="grid grid-cols-1 gap-px bg-[hsl(var(--accent)/.17)] sm:grid-cols-2">
            {ingredients.map(({ title, text, icon: Icon }, index) => (
              <div data-testid={`card-ingredient-${index}`} key={title} className="bg-[#d8dfc4] p-6 sm:p-8">
                <Icon size={24} strokeWidth={1.25} className="mb-12 text-[hsl(var(--primary))]" />
                <h3 className="font-display text-2xl italic text-[hsl(var(--accent))]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[hsl(var(--accent)/.68)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-[hsl(var(--accent)/.2)] pt-5 font-mono text-[9px] uppercase tracking-[.16em] text-[hsl(var(--accent)/.6)]">
          <span>Vegan</span><span>Not tested on animals</span><span>Made with intention</span><span>Recyclable glass</span>
        </div>
      </div>
    </section>
  );
}

function ReviewsCarousel({ onOpenWriteReview }: { onOpenWriteReview: () => void }) {
  const [reviews, setReviews] = useState<Review[]>(db.getReviews());
  const [active, setActive] = useState(0);

  useEffect(() => {
    const handleDbChange = () => setReviews(db.getReviews());
    window.addEventListener('arbab_db_change', handleDbChange);
    return () => window.removeEventListener('arbab_db_change', handleDbChange);
  }, []);

  const review = reviews[active] || reviews[0];
  const move = (direction: number) => setActive((active + direction + reviews.length) % reviews.length);

  return (
    <section className="bg-[hsl(var(--background))] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1060px] text-center">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="eyebrow">From the journal</p>
          <button
            onClick={onOpenWriteReview}
            className="flex items-center gap-2 rounded-full border border-[hsl(var(--accent))] px-4 py-1.5 font-mono text-[9px] uppercase tracking-[.15em] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]"
          >
            <MessageSquare size={12} /> Write a Review
          </button>
        </div>

        {review && (
          <div className="mx-auto mt-8 max-w-[780px]">
            <div className="flex justify-center text-amber-500 mb-4">
              {Array(review.rating).fill(0).map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <blockquote data-testid="text-review-quote" className="font-display text-4xl leading-[1.05] tracking-[-.03em] text-[hsl(var(--accent))] sm:text-6xl">“{review.quote}”</blockquote>
            <p data-testid="text-review-author" className="mt-8 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">
              {review.name} · {review.skinType || 'Verified ritualist'} · {review.city || 'Pakistan'}
            </p>
          </div>
        )}

        <div className="mt-12 flex items-center justify-center gap-5">
          <button data-testid="button-review-previous" onClick={() => move(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-[hsl(var(--border))] transition-colors hover:bg-[hsl(var(--muted))]" aria-label="Previous review"><ChevronLeft size={17} /></button>
          <div className="flex gap-2">{reviews.map((item, index) => <button data-testid={`button-review-${index}`} key={item.id} onClick={() => setActive(index)} className={`h-1.5 rounded-full transition-all ${index === active ? 'w-8 bg-[hsl(var(--primary))]' : 'w-1.5 bg-[hsl(var(--border))]'}`} aria-label={`Show review ${index + 1}`} />)}</div>
          <button data-testid="button-review-next" onClick={() => move(1)} className="grid h-10 w-10 place-items-center rounded-full border border-[hsl(var(--border))] transition-colors hover:bg-[hsl(var(--muted))]" aria-label="Next review"><ChevronRight size={17} /></button>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) {
      db.addSubscriber(email.trim());
      setSubmitted(true);
    }
  };
  return (
    <section id="contact" className="border-y border-[hsl(var(--accent)/.2)] bg-[#d8dfc4] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow text-[hsl(var(--accent)/.6)]">A note, now and then</p>
          <h2 className="mt-4 max-w-[570px] font-display text-5xl leading-[.9] tracking-[-.04em] text-[hsl(var(--accent))] sm:text-6xl">Good things,<br /><em>sent sparingly.</em></h2>
          <p className="mt-5 max-w-[350px] text-sm leading-6 text-[hsl(var(--accent)/.7)]">New rituals, ingredient notes, and small reminders to come back to yourself.</p>
        </div>
        <div className="w-full max-w-[480px]">
          {submitted ? (
            <div data-testid="status-newsletter-success" className="flex items-center gap-3 border-b border-[hsl(var(--accent)/.4)] pb-4 text-sm text-[hsl(var(--accent))]"><span className="grid h-7 w-7 place-items-center rounded-full bg-[hsl(var(--accent))] text-[hsl(var(--background))]"><Check size={15} /></span> You’re on the list. See you in your inbox.</div>
          ) : (
            <form onSubmit={submit} className="flex border-b border-[hsl(var(--accent)/.4)] pb-3">
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <input data-testid="input-newsletter-email" id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[hsl(var(--accent))] outline-none placeholder:text-[hsl(var(--accent)/.55)]" />
              <button data-testid="button-newsletter-submit" type="submit" className="flex items-center gap-2 py-2 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--accent))] transition-colors hover:text-[hsl(var(--primary))]">Join us <ArrowUpRight size={15} /></button>
            </form>
          )}
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[.13em] text-[hsl(var(--accent)/.5)]">No noise. Unsubscribe whenever you like.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[hsl(var(--accent))] px-5 pb-7 pt-16 text-[hsl(var(--background))] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <div>
            <Link data-testid="link-footer-logo" href="/" className="font-display text-5xl italic leading-none">Arbab</Link>
            <p className="mt-5 max-w-[190px] text-sm leading-6 text-[hsl(var(--background)/.65)]">Skin, considered.<br />Care, in the details.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 sm:grid-cols-3">
            <div>
              <p className="footer-heading">Explore</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[hsl(var(--background)/.7)]">
                <a href="#shop" className="footer-link">Shop Collection</a>
                <Link href="/story" className="footer-link">Our Philosophy</Link>
                <Link href="/track-order" className="footer-link">Track My Order</Link>
              </div>
            </div>
            <div>
              <p className="footer-heading">Help & Care</p>
              <div className="mt-4 flex flex-col gap-3 text-sm text-[hsl(var(--background)/.7)]">
                <Link href="/contact" className="footer-link">Contact Us</Link>
                <Link href="/policy" className="footer-link">Shipping & Returns</Link>
                <a href="#faq" className="footer-link">FAQ</a>
              </div>
            </div>
            <div>
              <p className="footer-heading">Follow</p>
              <div className="mt-4 flex gap-3">
                <a data-testid="link-instagram" href="https://instagram.com" aria-label="Instagram" className="social-link"><Instagram size={16} /></a>
                <a data-testid="link-facebook" href="https://facebook.com" aria-label="Facebook" className="social-link"><Facebook size={16} /></a>
                <a data-testid="link-youtube" href="https://youtube.com" aria-label="Youtube" className="social-link"><Youtube size={16} /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[hsl(var(--background)/.2)] pt-5 font-mono text-[9px] uppercase tracking-[.13em] text-[hsl(var(--background)/.5)] sm:flex-row">
          <span>© 2025 Arbab Skin Care</span>
          <Link href="/admin" className="hover:underline">Store Owner Login</Link>
          <span>Cash on Delivery Pakistan</span>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer({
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

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Product[]>([]);
  const [lastAdded, setLastAdded] = useState('');
  
  const [products, setProducts] = useState<Product[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [, setLocation] = useLocation();

  const reloadProducts = () => {
    setProducts(db.getProducts());
  };

  useEffect(() => {
    reloadProducts();
    const handleDbChange = () => reloadProducts();
    window.addEventListener('arbab_db_change', handleDbChange);
    return () => window.removeEventListener('arbab_db_change', handleDbChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen || isCheckoutOpen || isSearchOpen || isQuizOpen || isWriteReviewOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen, cartOpen, isCheckoutOpen, isSearchOpen, isQuizOpen, isWriteReviewOpen]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart((current) => [
      ...current,
      ...Array(quantity).fill(product)
    ]);
    setLastAdded(product.name);
    window.setTimeout(() => setLastAdded(''), 2200);
  };

  const addBundleToCart = (bundleProducts: Product[]) => {
    setCart((current) => [...current, ...bundleProducts]);
    setLastAdded('Routine Bundle');
    setCartOpen(true);
  };

  return (
    <div className="site-grain min-h-[100dvh]">
      <AnnouncementBar />
      <Navbar
        cartCount={cart.length}
        onCart={() => setCartOpen(true)}
        onMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero onOpenQuiz={() => setIsQuizOpen(true)} />
        <Collection
          products={products}
          onAdd={(p) => addToCart(p, 1)}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />
        <StorySection />
        <IngredientsSection />
        <ReviewsCarousel onOpenWriteReview={() => setIsWriteReviewOpen(true)} />
        <FAQAccordion />
        <Newsletter />
      </main>
      <Footer />

      {lastAdded && (
        <div data-testid="status-cart-feedback" className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-4 py-3 font-mono text-[10px] uppercase tracking-[.13em] text-[hsl(var(--background))] shadow-xl">
          <Check size={14} /> {lastAdded} added to bag
        </div>
      )}

      {cartOpen && (
        <CartDrawer
          items={cart}
          onClose={() => setCartOpen(false)}
          onRemove={(id) => {
            const index = cart.findIndex(item => item.id === id);
            if (index !== -1) {
              const newCart = [...cart];
              newCart.splice(index, 1);
              setCart(newCart);
            }
          }}
          onClear={() => setCart([])}
          onProceedCheckout={() => {
            setCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setLocation(`/product/${p.id}`)}
      />

      <SkinQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddBundleToCart={(bundle) => addBundleToCart(bundle)}
      />

      <ReviewModal
        products={products}
        isOpen={isWriteReviewOpen}
        onClose={() => setIsWriteReviewOpen(false)}
        onSuccess={() => reloadProducts()}
      />

      {isCheckoutOpen && (
        <CheckoutModal
          items={cart}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={() => setCart([])}
        />
      )}
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/admin" component={AdminPage} />
        <Route path="/track-order" component={TrackOrderPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/story" component={StoryPage} />
        <Route path="/policy" component={PolicyPage} />
        <Route path="/product/:id" component={ProductDetailPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;