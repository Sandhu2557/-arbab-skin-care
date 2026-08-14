import { useState, useEffect, lazy, Suspense, type FormEvent, type ChangeEvent } from 'react';
import { db, formatPKR } from '@/lib/db';
import { Product, Order, Subscriber, Review, Announcement } from '@/lib/types';
import {
  Lock,
  LogOut,
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  Truck,
  XCircle,
  RefreshCw,
  Search,
  ExternalLink,
  Star,
  Megaphone,
  Printer,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

const AdminAnalytics = lazy(() => import('@/components/admin-analytics'));

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Dashboard Data State
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'ORDERS' | 'PRODUCTS' | 'REVIEWS' | 'ANNOUNCEMENT' | 'SUBSCRIBERS' | 'ANALYTICS'>('OVERVIEW');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [announcement, setAnnouncement] = useState<Announcement>(db.getAnnouncement());
  const [orderFilter, setOrderFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Product Modal State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Announcement State
  const [bannerText, setBannerText] = useState(announcement.text);
  const [bannerActive, setBannerActive] = useState(announcement.active);

  const loadData = () => {
    setProducts(db.getProducts());
    setOrders(db.getOrders());
    setReviews(db.getReviews());
    setSubscribers(db.getSubscribers());
    const ann = db.getAnnouncement();
    setAnnouncement(ann);
    setBannerText(ann.text);
    setBannerActive(ann.active);
  };

  useEffect(() => {
    const auth = sessionStorage.getItem('arbab_admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }

    const handleDbChange = () => loadData();
    window.addEventListener('arbab_db_change', handleDbChange);
    return () => window.removeEventListener('arbab_db_change', handleDbChange);
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'arbab2025' || passwordInput === 'admin') {
      setIsAuthenticated(true);
      sessionStorage.setItem('arbab_admin_auth', 'true');
      setAuthError('');
      loadData();
    } else {
      setAuthError('Incorrect admin password. (Default is arbab2025)');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('arbab_admin_auth');
  };

  const handleSaveBanner = (e: FormEvent) => {
    e.preventDefault();
    db.saveAnnouncement({
      id: announcement.id,
      text: bannerText,
      active: bannerActive
    });
    alert('Announcement banner updated successfully!');
  };

  // Image File Upload Handler (converts chosen photo to DataURL)
  const handleImageFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct(prev => ({
          ...prev,
          image: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const totalRevenue = orders
    .filter(o => o.orderStatus !== 'CANCELLED')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter(o => o.orderStatus === 'PENDING');
  const deliveredOrders = orders.filter(o => o.orderStatus === 'DELIVERED');

  const filteredOrders = orders.filter(order => {
    const matchesFilter = orderFilter === 'ALL' || order.orderStatus === orderFilter;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery) ||
      order.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.price) return;

    if (editingProduct.id) {
      db.updateProduct(editingProduct.id, editingProduct);
    } else {
      db.addProduct({
        name: editingProduct.name,
        kind: editingProduct.kind || 'Facial Care',
        price: Number(editingProduct.price),
        size: editingProduct.size || '50 ml',
        image: editingProduct.image || '/product-calm-oil.png',
        tint: editingProduct.tint || 'bg-[#e6c2a8]',
        description: editingProduct.description || '',
        fullIngredients: editingProduct.fullIngredients || [],
        howToUse: editingProduct.howToUse || '',
        skinTypes: editingProduct.skinTypes || ['All Skin Types'],
        stockCount: Number(editingProduct.stockCount ?? 20)
      });
    }

    setIsProductModalOpen(false);
    setEditingProduct(null);
    loadData();
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--accent))] p-4 text-[hsl(var(--background))]">
        <div className="w-full max-w-md rounded-3xl border border-[hsl(var(--background)/.2)] bg-[hsl(var(--accent))] p-8 shadow-2xl">
          <div className="text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[hsl(var(--background)/.3)] bg-[hsl(var(--background)/.1)]">
              <Lock size={24} />
            </div>
            <h1 className="mt-5 font-display text-4xl italic">Arbab Admin</h1>
            <p className="mt-2 font-mono text-xs uppercase tracking-[.18em] text-[hsl(var(--background)/.7)]">
              Store Owner Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--background)/.7)]">
                Admin Secret Password
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                placeholder="Enter password (default: arbab2025)"
                className="mt-1.5 w-full rounded-2xl border border-[hsl(var(--background)/.3)] bg-transparent px-4 py-3 text-sm text-[hsl(var(--background))] outline-none focus:border-[hsl(var(--background))]"
              />
            </div>

            {authError && <p className="text-xs text-red-300">{authError}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-[hsl(var(--background))] py-3.5 font-mono text-[10px] uppercase tracking-[.2em] text-[hsl(var(--accent))] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <header className="sticky top-0 z-40 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/.95)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[hsl(var(--accent))] font-display text-lg italic text-[hsl(var(--background))]">
              a
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[.2em]">Arbab Store Management</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
            >
              View Storefront <ExternalLink size={12} />
            </a>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-[hsl(var(--border))] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--accent))] hover:bg-[hsl(var(--muted))]"
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[hsl(var(--border))] pb-4">
          <div className="flex flex-wrap gap-2">
            {(['OVERVIEW', 'ORDERS', 'PRODUCTS', 'REVIEWS', 'ANNOUNCEMENT', 'SUBSCRIBERS', 'ANALYTICS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[.16em] transition-all ${
                  activeTab === tab
                    ? 'bg-[hsl(var(--accent))] text-[hsl(var(--background))]'
                    : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))]'
                }`}
              >
                {tab.toLowerCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              if (confirm('Reset to default initial seed data?')) {
                db.resetToDefaults();
                loadData();
              }
            }}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
          >
            <RefreshCw size={12} /> Reset Seed Data
          </button>
        </div>

        {/* OVERVIEW */}
        {activeTab === 'OVERVIEW' && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Total Revenue</span>
                  <TrendingUp className="text-[hsl(var(--primary))]" size={20} />
                </div>
                <p className="mt-4 font-mono text-3xl font-bold text-[hsl(var(--accent))]">
                  {formatPKR(totalRevenue)}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                  From {orders.length} total orders
                </p>
              </div>

              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Pending COD Orders</span>
                  <ShoppingBag className="text-amber-600" size={20} />
                </div>
                <p className="mt-4 font-mono text-3xl font-bold text-amber-600">
                  {pendingOrders.length}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                  Needs dispatching
                </p>
              </div>

              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Delivered Orders</span>
                  <CheckCircle className="text-emerald-600" size={20} />
                </div>
                <p className="mt-4 font-mono text-3xl font-bold text-emerald-700">
                  {deliveredOrders.length}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                  Successfully completed
                </p>
              </div>

              <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Active Reviews</span>
                  <Star className="text-amber-500" size={20} />
                </div>
                <p className="mt-4 font-mono text-3xl font-bold text-[hsl(var(--accent))]">
                  {reviews.length}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                  Customer testimonials
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
              <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-4">
                <h3 className="font-display text-2xl italic text-[hsl(var(--accent))]">Recent Orders</h3>
                <button onClick={() => setActiveTab('ORDERS')} className="font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--primary))]">
                  View All Orders →
                </button>
              </div>

              <div className="mt-4 divide-y divide-[hsl(var(--border))]">
                {orders.slice(0, 4).map(order => (
                  <div key={order.id} className="flex flex-wrap items-center justify-between gap-4 py-3.5">
                    <div>
                      <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">
                        #{order.orderNumber}
                      </span>
                      <span className="ml-3 text-xs text-[hsl(var(--muted-foreground))]">
                        {order.customerName} ({order.city})
                      </span>
                    </div>
                    <div className="flex items-center gap-4 font-mono text-xs">
                      <span>{formatPKR(order.totalAmount)}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold ${
                        order.orderStatus === 'PENDING' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {activeTab === 'ORDERS' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative min-w-[260px] flex-1 max-w-md">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" size={15} />
                <input
                  type="text"
                  placeholder="Search order #, name, city or phone..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-[hsl(var(--border))] bg-transparent pl-10 pr-4 py-2.5 text-xs text-[hsl(var(--accent))] outline-none focus:border-[hsl(var(--primary))]"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--muted-foreground))]">Filter:</span>
                <select
                  value={orderFilter}
                  onChange={e => setOrderFilter(e.target.value)}
                  className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-xs font-mono text-[hsl(var(--accent))]"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING">PENDING</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/.4)] font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">
                    <tr>
                      <th className="px-6 py-4">Order #</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">City & Address</th>
                      <th className="px-6 py-4">Items</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Payment</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[hsl(var(--border))] text-[hsl(var(--accent))]">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center font-mono text-xs text-[hsl(var(--muted-foreground))]">
                          No orders found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map(order => (
                        <tr key={order.id} className="hover:bg-[hsl(var(--muted)/.2)]">
                          <td className="px-6 py-4 font-mono font-bold">{order.orderNumber}</td>
                          <td className="px-6 py-4">
                            <p className="font-bold">{order.customerName}</p>
                            <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{order.customerPhone}</p>
                          </td>
                          <td className="px-6 py-4 max-w-[200px]">
                            <p className="font-bold">{order.city}</p>
                            <p className="truncate text-[10px] text-[hsl(var(--muted-foreground))]">{order.address}</p>
                          </td>
                          <td className="px-6 py-4">
                            <ul className="space-y-0.5">
                              {order.items.map((item, idx) => (
                                <li key={idx} className="text-[11px]">
                                  {item.name} × {item.quantity}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="px-6 py-4 font-mono font-bold">{formatPKR(order.totalAmount)}</td>
                          <td className="px-6 py-4 font-mono text-[10px]">
                            <span className="block font-bold">{order.paymentMethod}</span>
                            <span className={order.paymentStatus === 'PAID' ? 'text-emerald-700 font-bold' : 'text-amber-700'}>
                              {order.paymentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`rounded-full px-2.5 py-1 font-mono text-[9px] font-bold ${
                              order.orderStatus === 'PENDING' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {order.orderStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => window.print()}
                                title="Print Shipping Invoice"
                                className="rounded-lg border border-gray-300 p-1.5 text-gray-700 hover:bg-gray-100"
                              >
                                <Printer size={14} />
                              </button>

                              {order.orderStatus === 'PENDING' && (
                                <button
                                  onClick={() => {
                                    db.updateOrderStatus(order.id, 'SHIPPED');
                                    loadData();
                                  }}
                                  title="Mark as Shipped via TCS"
                                  className="rounded-lg border border-blue-300 bg-blue-50 p-1.5 text-blue-700 hover:bg-blue-100"
                                >
                                  <Truck size={14} />
                                </button>
                              )}

                              {order.orderStatus !== 'DELIVERED' && (
                                <button
                                  onClick={() => {
                                    db.updateOrderStatus(order.id, 'DELIVERED', 'PAID');
                                    loadData();
                                  }}
                                  title="Mark as Delivered"
                                  className="rounded-lg border border-emerald-300 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                                >
                                  <CheckCircle size={14} />
                                </button>
                              )}

                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to permanently delete Order #${order.orderNumber}?`)) {
                                    db.deleteOrder(order.id);
                                    loadData();
                                  }
                                }}
                                title="Delete Order Permanently"
                                className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {activeTab === 'PRODUCTS' && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Product Catalog</h3>
              <button
                onClick={() => {
                  setEditingProduct({
                    name: '',
                    price: 2500,
                    stockCount: 50,
                    size: '50 ml',
                    kind: 'Facial Care',
                    image: '/product-calm-oil.png',
                    description: '',
                    tint: 'bg-[#e6c2a8]'
                  });
                  setIsProductModalOpen(true);
                }}
                className="flex items-center gap-2 rounded-full bg-[hsl(var(--accent))] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))]"
              >
                <Plus size={15} /> Add New Product
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map(product => (
                <div key={product.id} className="group relative rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-sm">
                  <div className={`relative aspect-square overflow-hidden rounded-2xl ${product.tint}`}>
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover mix-blend-multiply" />
                  </div>

                  <div className="mt-4">
                    <h4 className="font-display text-2xl italic text-[hsl(var(--accent))]">{product.name}</h4>
                    <p className="font-mono text-sm font-bold text-[hsl(var(--primary))]">{formatPKR(product.price)}</p>
                    <p className="mt-1 font-mono text-[10px] text-[hsl(var(--accent))] font-bold">
                      Stock: <span className={product.stockCount > 5 ? 'text-emerald-700' : 'text-amber-700'}>{product.stockCount} units</span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-[hsl(var(--border))] pt-3">
                    <button
                      onClick={() => {
                        setEditingProduct(product);
                        setIsProductModalOpen(true);
                      }}
                      className="flex-1 flex items-center justify-center gap-1 rounded-xl border border-[hsl(var(--border))] py-2 font-mono text-[10px] uppercase hover:bg-[hsl(var(--muted))]"
                    >
                      <Edit2 size={13} /> Edit Product
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete ${product.name}?`)) {
                          db.deleteProduct(product.id);
                          loadData();
                        }
                      }}
                      className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === 'REVIEWS' && (
          <div className="mt-8 space-y-6">
            <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Customer Reviews</h3>

            <div className="divide-y divide-[hsl(var(--border))] rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
              {reviews.map(review => (
                <div key={review.id} className="flex items-start justify-between py-4 first:pt-0 last:pb-0">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">{review.name} ({review.city})</span>
                      <div className="flex text-amber-500">
                        {Array(review.rating).fill(0).map((_, i) => (
                          <Star key={i} size={12} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 font-display text-lg italic text-[hsl(var(--accent))]">“{review.quote}”</p>
                    <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">For {review.productName}</p>
                  </div>

                  <button
                    onClick={() => {
                      db.deleteReview(review.id);
                      loadData();
                    }}
                    className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANNOUNCEMENT */}
        {activeTab === 'ANNOUNCEMENT' && (
          <div className="mt-8 max-w-xl space-y-6">
            <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Top Announcement Bar</h3>

            <form onSubmit={handleSaveBanner} className="rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 space-y-4 text-xs">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.14em]">Banner Text</label>
                <input
                  type="text"
                  required
                  value={bannerText}
                  onChange={e => setBannerText(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[hsl(var(--border))] bg-transparent px-4 py-3 outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="bannerActive"
                  checked={bannerActive}
                  onChange={e => setBannerActive(e.target.checked)}
                />
                <label htmlFor="bannerActive" className="font-mono text-[10px] uppercase">Active & Displaying on Top Header</label>
              </div>

              <button
                type="submit"
                className="rounded-full bg-[hsl(var(--accent))] px-6 py-3 font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--background))]"
              >
                Save Announcement Banner
              </button>
            </form>
          </div>
        )}

        {/* SUBSCRIBERS */}
        {activeTab === 'SUBSCRIBERS' && (
          <div className="mt-8 space-y-6">
            <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">Newsletter Subscribers</h3>
            <div className="overflow-hidden rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[hsl(var(--border))] bg-[hsl(var(--muted)/.4)] font-mono text-[10px] uppercase tracking-[.16em]">
                  <tr>
                    <th className="px-6 py-4">Email Address</th>
                    <th className="px-6 py-4">Subscribed On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[hsl(var(--border))]">
                  {subscribers.map(sub => (
                    <tr key={sub.id}>
                      <td className="px-6 py-4 font-mono font-bold text-[hsl(var(--accent))]">{sub.email}</td>
                      <td className="px-6 py-4 font-mono text-[10px] text-[hsl(var(--muted-foreground))]">
                        {new Date(sub.createdAt).toLocaleDateString('en-PK')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/* ANALYTICS */}
        {activeTab === 'ANALYTICS' && (
          <Suspense fallback={<div className="mt-8 p-10 text-center font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--muted-foreground))]">Loading analytics…</div>}>
            <AdminAnalytics orders={orders} />
          </Suspense>
        )}
      </main>

      {/* DARAZ-STYLE EDIT / ADD PRODUCT MODAL (WITH IMAGE FILE UPLOAD & PREVIEW) */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsProductModalOpen(false)} />
          <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[hsl(var(--background))] p-6 shadow-2xl border border-[hsl(var(--border))] sm:p-8">
            <h3 className="font-display text-2xl italic text-[hsl(var(--accent))]">
              {editingProduct.id ? 'Edit Product Details' : 'Add New Product (Daraz Seller Center)'}
            </h3>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-4 text-xs">
              {/* Product Photo Preview & Upload Section */}
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-center">
                <label className="block font-mono text-[10px] uppercase tracking-[.12em] text-[hsl(var(--muted-foreground))] mb-2">
                  Product Image Preview
                </label>

                {editingProduct.image ? (
                  <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-white p-2">
                    <img src={editingProduct.image} alt="Preview" className="h-full w-full object-contain" />
                  </div>
                ) : (
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-xl border border-dashed border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]">
                    <ImageIcon size={32} />
                  </div>
                )}

                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  <label className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] px-4 py-2 font-mono text-[10px] uppercase text-[hsl(var(--accent))] hover:bg-[hsl(var(--primary))] hover:text-white">
                    <Upload size={13} /> Choose Image File from Device
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Image URL (Alternative)</label>
                <input
                  type="text"
                  placeholder="/product-calm-oil.png or https://..."
                  value={editingProduct.image || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lavender Night Serum"
                  value={editingProduct.name || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Price in PKR (Rs.) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 3500"
                    value={editingProduct.price || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Inventory Quantity (Stock) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 50"
                    value={editingProduct.stockCount ?? 20}
                    onChange={e => setEditingProduct({ ...editingProduct, stockCount: Number(e.target.value) })}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Category / Subtitle</label>
                  <input
                    type="text"
                    placeholder="e.g. Moisture Cream"
                    value={editingProduct.kind || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, kind: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Size / Volume</label>
                  <input
                    type="text"
                    placeholder="e.g. 50 ml"
                    value={editingProduct.size || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, size: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[.12em]">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short summary describing the product..."
                  value={editingProduct.description || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[hsl(var(--border))] bg-transparent px-3 py-2 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[.14em]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[hsl(var(--accent))] px-6 py-2 font-mono text-[10px] uppercase tracking-[.14em] text-[hsl(var(--background))]"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
