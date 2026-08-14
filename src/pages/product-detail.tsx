import { useState, useEffect, useRef } from 'react';
import { useRoute, Link, useLocation } from 'wouter';
import { db, formatPKR } from '@/lib/db';
import { Product, Review } from '@/lib/types';
import {
  ArrowLeft,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Zap,
  ShoppingBag,
  Check,
  Plus,
  Minus,
  Leaf,
  Droplets,
  Sparkles,
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';
import { CheckoutModal } from '@/components/checkout-modal';
import { ReviewModal } from '@/components/review-modal';
import { CartDrawer } from '@/components/cart-drawer';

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
  'Gujranwala'
];

export default function ProductDetailPage() {
  const [, params] = useRoute('/product/:id');
  const [, setLocation] = useLocation();
  const productId = params?.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Lahore');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Product[]>(() => db.getCart());

  const loadData = () => {
    if (productId) {
      const p = db.getProductById(productId);
      setProduct(p || null);
      const prods = db.getProducts();
      setAllProducts(prods);
      const revs = db.getReviews(productId);
      setReviews(revs);
    }
  };

  useEffect(() => {
    loadData();
    window.scrollTo(0, 0);

    const handleDbChange = () => loadData();
    window.addEventListener('arbab_db_change', handleDbChange);
    return () => window.removeEventListener('arbab_db_change', handleDbChange);
  }, [productId]);

  const cartJsonRef = useRef('');
  useEffect(() => {
    const handleCartChange = () => {
      const next = db.getCart();
      const serialized = JSON.stringify(next);
      if (serialized !== cartJsonRef.current) {
        cartJsonRef.current = serialized;
        setCartItems(next);
      }
    };
    window.addEventListener('arbab_cart_change', handleCartChange);
    return () => window.removeEventListener('arbab_cart_change', handleCartChange);
  }, []);

  const lastCartJson = useRef('');
  useEffect(() => {
    const serialized = JSON.stringify(cartItems);
    if (serialized !== lastCartJson.current) {
      lastCartJson.current = serialized;
      db.setCart(cartItems);
    }
  }, [cartItems]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))] p-6 text-center">
        <div>
          <h2 className="font-display text-3xl italic text-[hsl(var(--accent))]">Product Not Found</h2>
          <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">The requested skincare product does not exist or has been removed.</p>
          <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-6 py-3 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--background))]">
            <ArrowLeft size={14} /> Return to Store
          </Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = product.stockCount <= 0;
  const recommendedProducts = allProducts.filter(p => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    setAdded(true);
    setCartItems(prev => [...prev, ...Array(quantity).fill(product)]);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    setCartItems(Array(quantity).fill(product));
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.92)] px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.18em] text-[hsl(var(--accent))] hover:text-[hsl(var(--primary))]">
            <ArrowLeft size={16} /> Back to Shop
          </Link>
          <Link href="/" className="font-display text-2xl italic leading-none text-[hsl(var(--accent))]">
            Arbab
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-4 py-2 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--background))]"
          >
            <ShoppingBag size={14} /> {cartItems.length > 0 ? `${cartItems.length} in Bag` : 'Bag'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
        {/* FULL PAGE DARAZ PRODUCT DETAIL SECTION */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Large Product Image & Gallery */}
          <div className="lg:col-span-6 space-y-6">
            <div className={`relative aspect-square overflow-hidden rounded-3xl ${product.tint} p-8 border border-[hsl(var(--border))] shadow-sm`}>
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 hover:scale-105"
              />
              <span className="absolute left-6 top-6 rounded-full bg-[hsl(var(--background)/.9)] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--accent))] backdrop-blur-sm">
                {product.kind} · {product.size}
              </span>
              {isOutOfStock && (
                <span className="absolute right-6 top-6 rounded-full bg-red-600 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[.18em] text-white">
                  Sold Out
                </span>
              )}
            </div>

            {/* Daraz Seller & Service Trust Cards */}
            <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-3 font-mono">
                <span className="font-bold text-sm text-[hsl(var(--accent))] flex items-center gap-2">
                  <ShieldCheck size={18} className="text-emerald-700" /> Official Arbab Flagship Store
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-[10px] font-bold text-emerald-800">
                  98% Positive Ratings
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-[hsl(var(--accent))]">
                <div className="flex items-center gap-2 rounded-xl bg-[hsl(var(--background))] p-3 border border-[hsl(var(--border))]">
                  <ShieldCheck size={16} className="text-[hsl(var(--primary))]" /> 100% Authentic Brand
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[hsl(var(--background))] p-3 border border-[hsl(var(--border))]">
                  <RotateCcw size={16} className="text-[hsl(var(--primary))]" /> 7 Days Easy Returns
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[hsl(var(--background))] p-3 border border-[hsl(var(--border))]">
                  <Truck size={16} className="text-[hsl(var(--primary))]" /> Cash on Delivery Available
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[hsl(var(--background))] p-3 border border-[hsl(var(--border))]">
                  <Sparkles size={16} className="text-[hsl(var(--primary))]" /> Fresh Small Batch
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Complete Specifications & Purchase Bar */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <p className="eyebrow">{product.kind}</p>
              <h1 className="font-display text-5xl italic text-[hsl(var(--accent))] sm:text-6xl">
                {product.name}
              </h1>

              {/* Star Rating Breakdown Header */}
              <div className="mt-3 flex items-center gap-3 text-sm">
                <div className="flex text-amber-500">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(product.rating || 5) ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="font-mono font-bold text-[hsl(var(--accent))]">
                  {product.rating || 4.9} / 5.0
                </span>
                <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">
                  ({reviews.length || product.reviewCount || 48} Customer Reviews)
                </span>
              </div>

              {/* Price Display */}
              <div className="mt-5 flex items-baseline gap-4">
                <span className="font-mono text-3xl font-bold text-[hsl(var(--primary))]">
                  {formatPKR(product.price)}
                </span>
                <span className="font-mono text-xs text-[hsl(var(--accent))] font-bold">
                  Availability: {isOutOfStock ? <span className="text-red-600">Out of Stock</span> : <span className="text-emerald-700">In Stock ({product.stockCount} units)</span>}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                {product.description}
              </p>

              {/* Daraz Delivery Estimator by City */}
              <div className="mt-6 rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] flex items-center gap-1.5">
                    <Truck size={14} className="text-[hsl(var(--primary))]" /> Delivery & Shipping Estimator
                  </span>
                  <select
                    value={selectedCity}
                    onChange={e => setSelectedCity(e.target.value)}
                    className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-1.5 font-mono text-[10px] text-[hsl(var(--accent))]"
                  >
                    {PAKISTAN_CITIES.map(c => (
                      <option key={c} value={c}>Deliver to: {c}</option>
                    ))}
                  </select>
                </div>
                <p className="text-xs text-[hsl(var(--accent))]">
                  Est. Express Delivery to <strong>{selectedCity}</strong>: 2 to 3 Business Days via TCS Courier
                </p>
                <p className="text-[10px] text-[hsl(var(--muted-foreground))]">
                  Shipping Fee: Rs. 199 or <strong>FREE Express Shipping</strong> on orders over Rs. 3,500
                </p>
              </div>

              {/* Suitable Skin Types Badges */}
              {product.skinTypes && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent)/.7)]">
                    Suitable For Skin Types
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {product.skinTypes.map(st => (
                      <span key={st} className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--accent)/.2)] bg-[hsl(var(--accent)/.05)] px-3 py-1 font-mono text-[10px] text-[hsl(var(--accent))]">
                        <Sparkles size={11} className="text-[hsl(var(--primary))]" /> {st}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Botanical Ingredients List */}
              {product.fullIngredients && (
                <div className="mt-6 border-t border-[hsl(var(--border))] pt-4 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] flex items-center gap-1.5">
                    <Leaf size={14} className="text-[hsl(var(--primary))]" /> Key Ingredients Breakdown
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5 text-xs text-[hsl(var(--muted-foreground))] sm:grid-cols-2">
                    {product.fullIngredients.map(ing => (
                      <li key={ing} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" /> {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* How to Apply */}
              {product.howToUse && (
                <div className="mt-6 border-t border-[hsl(var(--border))] pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] flex items-center gap-1.5">
                    <Droplets size={14} className="text-[hsl(var(--primary))]" /> How To Apply (Routine Steps)
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {product.howToUse}
                  </p>
                </div>
              )}
            </div>

            {/* Actions: Quantity + Add to Bag + Daraz BUY NOW */}
            <div className="mt-8 border-t border-[hsl(var(--border))] pt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                {/* Quantity Control */}
                <div className="flex items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--muted)/.3)] p-1.5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isOutOfStock}
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-[hsl(var(--background))] disabled:opacity-40"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-bold text-[hsl(var(--accent))]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    disabled={quantity >= product.stockCount || isOutOfStock}
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-[hsl(var(--background))] disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 rounded-full py-4 font-mono text-[11px] uppercase tracking-[.18em] transition-all ${
                    added
                      ? 'bg-emerald-700 text-white'
                      : isOutOfStock
                      ? 'cursor-not-allowed bg-gray-300 text-gray-500'
                      : 'border border-[hsl(var(--accent))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]'
                  }`}
                >
                  {added ? 'Added to Bag' : 'Add to Bag'}
                </button>

                {/* DARAZ BUY NOW INSTANT CHECKOUT */}
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--primary))] py-4 font-mono text-[11px] uppercase tracking-[.18em] text-[hsl(var(--primary-foreground))] shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
                >
                  <Zap size={16} fill="currentColor" /> Buy Now · {formatPKR(product.price * quantity)}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CUSTOMER REVIEWS SECTION SPECIFIC TO THIS PRODUCT */}
        <section className="border-t border-[hsl(var(--border))] pt-12 space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Social Proof & Feedback</p>
              <h3 className="font-display text-4xl italic text-[hsl(var(--accent))]">Customer Reviews</h3>
            </div>
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--accent))] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--background))]"
            >
              <MessageSquare size={14} /> Write a Review for {product.name}
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.length === 0 ? (
              <div className="col-span-full py-8 text-center font-mono text-xs text-[hsl(var(--muted-foreground))]">
                No reviews published yet for this product. Be the first to write one!
              </div>
            ) : (
              reviews.map(rev => (
                <div key={rev.id} className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 space-y-3">
                  <div className="flex text-amber-500">
                    {Array(rev.rating).fill(0).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote className="font-display text-xl italic text-[hsl(var(--accent))]">
                    “{rev.quote}”
                  </blockquote>
                  <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">
                    {rev.name} · {rev.skinType || 'Verified Buyer'} · {rev.city || 'Pakistan'}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* RECOMMENDED PRODUCTS SECTION ("YOU MAY ALSO LIKE") */}
        <section className="border-t border-[hsl(var(--border))] pt-12 space-y-8">
          <div>
            <p className="eyebrow">Complete Your Routine</p>
            <h3 className="font-display text-4xl italic text-[hsl(var(--accent))]">Recommended For You</h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedProducts.map(rec => (
              <div
                key={rec.id}
                onClick={() => setLocation(`/product/${rec.id}`)}
                className="group cursor-pointer rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 transition-all hover:shadow-lg"
              >
                <div className={`relative aspect-square overflow-hidden rounded-2xl ${rec.tint}`}>
                  <img src={rec.image} alt={rec.name} className="h-full w-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-[hsl(var(--background)/.8)] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.14em]">
                    {rec.kind}
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <h4 className="font-display text-2xl italic text-[hsl(var(--accent))] group-hover:text-[hsl(var(--primary))]">
                      {rec.name}
                    </h4>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] line-clamp-1">{rec.description}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">{formatPKR(rec.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Write Review Modal */}
      <ReviewModal
        products={allProducts}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSuccess={() => loadData()}
      />

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          items={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={() => setCartItems([])}
        />
      )}

      {/* Shopping Bag Drawer */}
      {isCartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onRemove={(id) => {
            const index = cartItems.findIndex(item => item.id === id);
            if (index !== -1) {
              const newCart = [...cartItems];
              newCart.splice(index, 1);
              setCartItems(newCart);
            }
          }}
          onClear={() => setCartItems([])}
          onProceedCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}
    </div>
  );
}
