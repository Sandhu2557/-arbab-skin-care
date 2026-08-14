import { Product, Order, Subscriber, Review, Announcement } from './types';

const PRODUCTS_KEY = 'arbab_products_v1';
const ORDERS_KEY = 'arbab_orders_v1';
const SUBSCRIBERS_KEY = 'arbab_subscribers_v1';
const REVIEWS_KEY = 'arbab_reviews_v1';
const ANNOUNCEMENT_KEY = 'arbab_announcement_v1';
const CART_KEY = 'arbab_cart_v1';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'calm-oil',
    name: 'Calm No. 01',
    kind: 'Facial oil',
    price: 4200,
    size: '30 ml',
    image: '/product-calm-oil.png',
    tint: 'bg-[#e6c2a8]',
    description: 'A quiet, glow-giving blend for skin that wants less.',
    fullIngredients: [
      'Jojoba Seed Oil (Simmondsia Chinensis)',
      'Rosehip Fruit Oil (Rosa Canina)',
      'Squalane (Sugar-derived)',
      'Sea Buckthorn Fruit Oil (Hippophae Rhamnoides)',
      'Vitamin E (Tocopherol)',
      'Chamomile Flower Extract'
    ],
    howToUse: 'Warm 3–4 drops between clean palms and gently press into damp face, neck, and décolletage morning or evening.',
    skinTypes: ['Sensitive', 'Dry', 'Combination', 'Normal'],
    stockCount: 25,
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true
  },
  {
    id: 'daily-veil',
    name: 'Daily Veil',
    kind: 'Moisture cream',
    price: 3800,
    size: '50 ml',
    image: '/product-veil-cream.png',
    tint: 'bg-[#d7d9c5]',
    description: 'A soft, breathable layer of lasting hydration.',
    fullIngredients: [
      'Aloe Vera Leaf Juice',
      'Ceramide NP',
      'Niacinamide (Vitamin B3)',
      'Hyaluronic Acid (Multi-molecular weight)',
      'Shea Butter (Butyrospermum Parkii)',
      'Green Tea Extract (Camellia Sinensis)'
    ],
    howToUse: 'Smooth 1–2 pumps over clean skin as the final moisturizing step in your morning or evening ritual.',
    skinTypes: ['All Skin Types', 'Dehydrated', 'Sensitive'],
    stockCount: 40,
    rating: 4.8,
    reviewCount: 36,
    isFeatured: true
  },
  {
    id: 'soft-reset',
    name: 'Soft Reset',
    kind: 'Cream cleanser',
    price: 2800,
    size: '120 ml',
    image: '/product-wash.png',
    tint: 'bg-[#d7bda0]',
    description: 'A milky cleanse that leaves the good stuff behind.',
    fullIngredients: [
      'Sweet Almond Oil (Prunus Amygdalus Dulcis)',
      'Glycerin (Plant-based)',
      'Oat Kernel Extract (Avena Sativa)',
      'Centella Asiatica (Gotu Kola) Extract',
      'Coco-Glucoside',
      'Rose Water'
    ],
    howToUse: 'Massage 2 pumps onto dry or damp skin for 60 seconds. Rinse thoroughly with lukewarm water or wipe away with a soft warm cloth.',
    skinTypes: ['Sensitive', 'Dry', 'Acne-prone', 'Normal'],
    stockCount: 30,
    rating: 5.0,
    reviewCount: 52,
    isFeatured: true
  },
  {
    id: 'ritual-set',
    name: 'The Ritual Set',
    kind: 'Three-piece ritual',
    price: 9600,
    size: 'Curated set',
    image: '/hero-still-life.png',
    tint: 'bg-[#b7c0a0]',
    description: 'The considered beginning, middle, and end of your day.',
    fullIngredients: [
      'Soft Reset Cleanser (120ml)',
      'Daily Veil Moisture Cream (50ml)',
      'Calm No. 01 Facial Oil (30ml)'
    ],
    howToUse: 'Begin with Soft Reset to cleanse, follow with Daily Veil to hydrate, and seal with 3 drops of Calm No. 01 for a healthy barrier.',
    skinTypes: ['All Skin Types'],
    stockCount: 15,
    rating: 4.9,
    reviewCount: 64,
    isFeatured: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'calm-oil',
    productName: 'Calm No. 01',
    name: 'Mina R.',
    rating: 5,
    quote: 'Arbab makes my bathroom feel like a place I want to linger. The oil is light, comforting, and somehow makes my whole face look rested.',
    skinType: 'Dry & Sensitive',
    city: 'Lahore',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    status: 'APPROVED'
  },
  {
    id: 'rev-2',
    productId: 'daily-veil',
    productName: 'Daily Veil',
    name: 'Leila H.',
    rating: 5,
    quote: 'Nothing is overcomplicated. My skin feels calm, my shelf looks beautiful, and I actually look forward to the two minutes I give myself at night.',
    skinType: 'Combination',
    city: 'Karachi',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    status: 'APPROVED'
  },
  {
    id: 'rev-3',
    productId: 'soft-reset',
    productName: 'Soft Reset',
    name: 'Sana K.',
    rating: 5,
    quote: 'The kind of skincare that respects your attention. A small routine with a noticeable, very real difference.',
    skinType: 'Sensitive',
    city: 'Islamabad',
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    status: 'APPROVED'
  }
];

export const DEFAULT_ANNOUNCEMENT: Announcement = {
  id: 'ann-1',
  text: '🌿 Free Express Shipping across Pakistan on orders over Rs. 3,500 · Cash on Delivery Available',
  active: true
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'ASC-1001',
    customerName: 'Ayesha Khan',
    customerEmail: 'ayesha.k@example.com',
    customerPhone: '0300-1234567',
    address: 'House 42, Block C, Gulberg III',
    city: 'Lahore',
    postalCode: '54000',
    items: [
      {
        productId: 'calm-oil',
        name: 'Calm No. 01',
        price: 4200,
        quantity: 1,
        size: '30 ml',
        image: '/product-calm-oil.png'
      },
      {
        productId: 'daily-veil',
        name: 'Daily Veil',
        price: 3800,
        quantity: 1,
        size: '50 ml',
        image: '/product-veil-cream.png'
      }
    ],
    totalAmount: 8000,
    paymentMethod: 'COD',
    paymentStatus: 'PENDING',
    orderStatus: 'DELIVERED',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 'ord-1002',
    orderNumber: 'ASC-1002',
    customerName: 'Zainab Malik',
    customerEmail: 'zainab.m@example.com',
    customerPhone: '0321-9876543',
    address: 'Apartment 5B, Creek Vista, Phase 8 DHA',
    city: 'Karachi',
    postalCode: '75500',
    items: [
      {
        productId: 'ritual-set',
        name: 'The Ritual Set',
        price: 9600,
        quantity: 1,
        size: 'Curated set',
        image: '/hero-still-life.png'
      }
    ],
    totalAmount: 9600,
    paymentMethod: 'COD',
    paymentStatus: 'PENDING',
    orderStatus: 'PENDING',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

function notifyChange() {
  window.dispatchEvent(new Event('arbab_db_change'));
}

function notifyCartChange() {
  window.dispatchEvent(new Event('arbab_cart_change'));
}

export const db = {
  // CART (shared across pages)
  getCart(): Product[] {
    try {
      const data = localStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  setCart(items: Product[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    notifyCartChange();
  },

  addToCart(items: Product[]): void {
    const current = this.getCart();
    this.setCart([...current, ...items]);
  },

  // PRODUCTS
  getProducts(): Product[] {
    try {
      const data = localStorage.getItem(PRODUCTS_KEY);
      if (!data) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
        return INITIAL_PRODUCTS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  },

  saveProducts(products: Product[]): void {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    notifyChange();
  },

  addProduct(product: Omit<Product, 'id' | 'rating' | 'reviewCount'>): Product {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0
    };
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  },

  updateProduct(id: string, updates: Partial<Product>): void {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      this.saveProducts(products);
    }
  },

  deleteProduct(id: string): void {
    const products = this.getProducts().filter(p => p.id !== id);
    this.saveProducts(products);
  },

  // ORDERS
  getOrders(): Order[] {
    try {
      const data = localStorage.getItem(ORDERS_KEY);
      if (!data) {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
        return INITIAL_ORDERS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_ORDERS;
    }
  },

  getOrderByNumberAndPhone(orderNumber: string, phone: string): Order | undefined {
    const cleanNum = orderNumber.trim().toUpperCase().replace('#', '');
    const cleanPhone = phone.trim();
    return this.getOrders().find(o => 
      o.orderNumber.toUpperCase() === cleanNum &&
      o.customerPhone.includes(cleanPhone)
    );
  },

  getOrdersByPhone(phone: string): Order[] {
    const cleanPhone = phone.trim();
    return this.getOrders().filter(o => o.customerPhone.includes(cleanPhone));
  },

  saveOrders(orders: Order[]): void {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    notifyChange();
  },

  createOrder(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Order {
    const orders = this.getOrders();
    const orderNum = 1000 + orders.length + 1;
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `ASC-${orderNum}`,
      createdAt: new Date().toISOString()
    };
    orders.unshift(newOrder);
    this.saveOrders(orders);

    // Decrement stock
    const products = this.getProducts();
    newOrder.items.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        prod.stockCount = Math.max(0, prod.stockCount - item.quantity);
      }
    });
    this.saveProducts(products);

    return newOrder;
  },

  updateOrderStatus(orderId: string, status: Order['orderStatus'], paymentStatus?: Order['paymentStatus']): void {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.orderStatus = status;
      if (paymentStatus) {
        order.paymentStatus = paymentStatus;
      }
      this.saveOrders(orders);
    }
  },

  deleteOrder(orderId: string): void {
    const orders = this.getOrders().filter(o => o.id !== orderId);
    this.saveOrders(orders);
  },

  // REVIEWS
  getReviews(productId?: string): Review[] {
    try {
      const data = localStorage.getItem(REVIEWS_KEY);
      const reviews: Review[] = data ? JSON.parse(data) : INITIAL_REVIEWS;
      if (productId) {
        return reviews.filter(r => r.productId === productId && r.status === 'APPROVED');
      }
      return reviews;
    } catch {
      return INITIAL_REVIEWS;
    }
  },

  addReview(reviewData: Omit<Review, 'id' | 'createdAt' | 'status'>): Review {
    const reviews = this.getReviews();
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'APPROVED'
    };
    reviews.unshift(newReview);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));

    const productReviews = reviews.filter(r => r.productId === reviewData.productId && r.status === 'APPROVED');
    const avgRating = Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1));
    this.updateProduct(reviewData.productId, {
      rating: avgRating,
      reviewCount: productReviews.length
    });

    notifyChange();
    return newReview;
  },

  deleteReview(id: string): void {
    const reviews = this.getReviews().filter(r => r.id !== id);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    notifyChange();
  },

  // ANNOUNCEMENT
  getAnnouncement(): Announcement {
    try {
      const data = localStorage.getItem(ANNOUNCEMENT_KEY);
      return data ? JSON.parse(data) : DEFAULT_ANNOUNCEMENT;
    } catch {
      return DEFAULT_ANNOUNCEMENT;
    }
  },

  saveAnnouncement(announcement: Announcement): void {
    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(announcement));
    notifyChange();
  },

  // SUBSCRIBERS
  getSubscribers(): Subscriber[] {
    try {
      const data = localStorage.getItem(SUBSCRIBERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addSubscriber(email: string): boolean {
    const subs = this.getSubscribers();
    if (subs.some(s => s.email.toLowerCase() === email.toLowerCase())) {
      return false;
    }
    subs.unshift({
      id: `sub-${Date.now()}`,
      email,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(subs));
    notifyChange();
    return true;
  },

  // RESET
  resetToDefaults(): void {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_ORDERS));
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(INITIAL_REVIEWS));
    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(DEFAULT_ANNOUNCEMENT));
    localStorage.removeItem(SUBSCRIBERS_KEY);
    notifyChange();
  }
};

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
