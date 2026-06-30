import { Product, Blog, Category, Review, MediaItem, TrashItem, SiteSettings } from '../types.ts';

// Initial default categories
const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Business Systems', slug: 'business-systems' },
  { id: 'cat-2', name: 'Water Station Systems', slug: 'water-station' },
  { id: 'cat-3', name: 'Gas Station Systems', slug: 'gas-station' },
  { id: 'cat-4', name: 'Finance Trackers', slug: 'finance-trackers' },
  { id: 'cat-5', name: 'Inventory Systems', slug: 'inventory-systems' },
  { id: 'cat-6', name: 'PWA Templates', slug: 'pwa-templates' },
  { id: 'cat-7', name: 'Spreadsheet Templates', slug: 'spreadsheet-templates' },
];

// Initial default products (stored in DB to allow full CRUD: edit, delete, etc.)
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'AquaFlow Pro: Water Station Management',
    price: 149.00,
    description: 'A complete Progressive Web App designed specifically for water refilling stations. Manage container inventories, customer accounts, delivery logs, expense tracking, and generate elegant daily income reports directly on any smartphone or tablet.',
    category: 'cat-2',
    version: '2.4.1',
    features: [
      'Interactive dashboard for daily refilled vs delivered gallons',
      'Customer accounts with pre-paid balances and container deposits',
      'Delivery personnel logs and route tracking',
      'Fully installable PWA with offline sales queuing capabilities',
      'Thermal printer receipt layout optimization',
      'Expense categorizer and net monthly profit calculators'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    ],
    demoLink: 'https://aquaflow-demo.cozysheets.com',
    buyLink: 'https://buy.stripe.com/demo_aquaflow',
    status: 'Published',
    tags: ['water station', 'pos', 'pwa', 'business management', 'offline'],
    changelog: [
      { version: '2.4.1', date: '2026-05-12', changes: ['Added barcode printing utility for prepaid tags', 'Fixed offline transaction sync queue latency'] },
      { version: '2.4.0', date: '2026-03-01', changes: ['Upgraded interface layout to compact density', 'Added dark ambient toggle option for delivery drivers'] }
    ]
  },
  {
    id: 'prod-2',
    name: 'PetroGas Suite: Fuel Station Analytics',
    price: 299.00,
    description: 'Real-time calibration logs, pump reading recorders, cash reconciliation trackers, and multi-shift manager reports. Designed for independent fuel stations who want to eliminate manual paper logging and audit discrepancies instantly.',
    category: 'cat-3',
    version: '1.8.0',
    features: [
      'Pump meter reading logs with automatic variance calculations',
      'Fuel storage tank dipstick readings and wet stock reconciliation',
      'Shift handover sheets with cash register audits',
      'Price update scheduler with instant notification system',
      'Employee attendance tracker and credit sale logging'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=400&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b446d2e6?auto=format&fit=crop&w=800&q=80'
    ],
    demoLink: 'https://petrogas-demo.cozysheets.com',
    buyLink: 'https://buy.stripe.com/demo_petrogas',
    status: 'Published',
    tags: ['gas station', 'pump logs', 'inventory', 'cashier audit'],
    changelog: [
      { version: '1.8.0', date: '2026-06-15', changes: ['Added dip-to-volume calibration chart loader', 'Enabled local PDF shift receipt downloads'] }
    ]
  },
  {
    id: 'prod-3',
    name: 'LedgerPro Sheet: Ultimate Personal Finance',
    price: 34.00,
    description: 'An exceptionally advanced Excel & Google Sheets dashboard to command your capital. Simply input your expenses and income, and watch the system automatically compute tax brackets, investment distributions, debt snowball timelines, and yearly cash flow.',
    category: 'cat-4',
    version: '4.2.0',
    features: [
      'Interactive monthly calendar views generated entirely via formulas',
      'Automated debt snowball and avalanche repayment calculators',
      'Multi-currency support with dynamic API exchange updates',
      'Sleek visual dashboard containing 12 automated sparkline gauges',
      'Included offline Excel workbook and pre-configured Google Sheets link'
    ],
    thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
    ],
    buyLink: 'https://buy.stripe.com/demo_ledgerpro',
    status: 'Published',
    tags: ['google sheets', 'excel', 'finance tracker', 'budgeting', 'templates'],
    changelog: [
      { version: '4.2.0', date: '2026-01-20', changes: ['Integrated dynamic IRS tax bracket charts for 2026', 'Restructured monthly dashboard to reduce column clutter'] }
    ]
  }
];

// Initial default blog posts
const DEFAULT_BLOGS: Blog[] = [
  {
    id: 'blog-1',
    title: 'Why PWAs Are Replacing Traditional Apps for Small Retailers',
    slug: 'pwa-replacing-traditional-apps-small-retail',
    content: `For decades, small businesses like water stations, gas pumps, and boutique shops had two choices when digitizing: complex paper logbooks or expensive native apps costing thousands. 

Enter the **Progressive Web App (PWA)**. 

### What is a PWA?
A PWA is a website that behaves exactly like an installable app. Users can tap "Add to Home Screen" from Chrome or Safari, and instantly have a launch icon, offline access, and full hardware integration without visiting an App Store.

### 3 Major Benefits for Retail Operations:
1. **Zero Install Friction**: Clients and managers do not need to download a 100MB file. It installs in 2 seconds.
2. **True Offline Functionality**: If your internet drops, the service worker takes over, caches data, queues transactions, and uploads them when service resumes. This is crucial for local shops with spotty networks.
3. **Cross-Platform Consistency**: The same system runs flawlessly on an Android tablet, iPad, rugged handheld, or desktop laptop.

In Cozy Sheets, we focus specifically on building PWAs that solve these problems directly out of the box. Our tools like *AquaFlow Pro* are proof that local retailers can run sophisticated software without complex server infrastructure.`,
    featuredImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    category: 'Business Systems',
    status: 'Published',
    createdAt: '2026-06-10'
  },
  {
    id: 'blog-2',
    title: 'How to Master Spreadsheet Automation Without Visual Basic',
    slug: 'master-spreadsheet-automation-no-vba',
    content: `Many spreadsheet users assume you need to master VBA (Visual Basic for Applications) or Apps Script to build smart, interactive templates. That is no longer true.

With modern formulas like \`LAMBDA\`, \`LET\`, and dynamic array references, you can construct complex calculators that run at ten times the speed of traditional scripts.

### Why Avoid VBA?
- **Security Banners**: Many companies block macro-enabled workbooks (\`.xlsm\`) altogether.
- **Mobile Compatibility**: Macros do not run on mobile sheets. Modern functions do.
- **Maintainability**: Debugging script files is slow and separates your logic from your layout.

### Recommended Formulas to Study:
1. **LET**: Assigns names to calculation results. This prevents repeating expensive nested formulas.
2. **XLOOKUP**: The robust, safe, and lightning-fast successor to VLOOKUP.
3. **FILTER**: Creates dynamic lists that update instantly without manual cell dragging.

All templates inside *Cozy Sheets* are constructed using these robust, clean, and macro-free methodologies to ensure universal compatibility.`,
    featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    category: 'Spreadsheet Templates',
    status: 'Published',
    createdAt: '2026-06-25'
  }
];

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Cozy Sheets',
  logo: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=80&h=80&q=80',
  primaryColor: '#2563eb', // Slate blue
  footerText: '© 2026 Cozy Sheets Marketplace. All rights reserved. Premium PWAs, Business Systems, and Sheet Templates.',
  aboutText: 'Cozy Sheets is an independent software marketplace engineered by senior product designers. We build highly efficient, lightweight Progressive Web Apps, business logs, and spreadsheet templates crafted specifically to help small businesses track inventory, balance ledgers, and manage operations with zero administrative bloat.',
  contactDetails: {
    facebook: 'https://facebook.com/cozysheets',
    messenger: 'https://m.me/cozysheets',
    email: 'hello@cozysheets.com',
    phone: '+1 (555) 492-0924',
    twitter: 'https://twitter.com/cozysheets',
    github: 'https://github.com/cozysheets'
  },
  seo: {
    pageTitle: 'Cozy Sheets | Premium PWAs, Gas & Water Station Systems & Finance Templates',
    description: 'Shop highly optimized Progressive Web Apps, fuel/water station trackers, and professional Excel/Google Sheets dashboards to power your local business.',
    keywords: 'pwa, spreadsheet templates, water station software, gas station system, business dashboard, excel template, google sheets tracker, cozy sheets'
  }
};

const DEFAULT_REVIEWS: Review[] = [
  { id: 'rev-1', productId: 'prod-1', userName: 'Johnathan R.', rating: 5, comment: 'AquaFlow transformed our water shop. The delivery drivers love the offline PWA installation on their cheap Android phones. No training needed!', date: '2026-05-24' },
  { id: 'rev-2', productId: 'prod-1', userName: 'Maria S.', rating: 4, comment: 'Excellent sales metrics dashboard. Highly recommended!', date: '2026-06-02' },
  { id: 'rev-3', productId: 'prod-2', userName: 'David K.', rating: 5, comment: 'Completely eliminated pump reading cash discrepancies. Best $299 ever spent.', date: '2026-06-20' },
  { id: 'rev-4', productId: 'prod-3', userName: 'Elena T.', rating: 5, comment: 'Insanely good formulas. No macro alerts, runs instantly on my Excel mobile app.', date: '2026-02-14' }
];

const DEFAULT_MEDIA: MediaItem[] = [
  { id: 'med-1', name: 'aquaflow_logo.png', url: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=80', size: '42 KB', uploadedAt: '2026-04-10' },
  { id: 'med-2', name: 'petrogas_pumps.jpg', url: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=400&q=80', size: '156 KB', uploadedAt: '2026-05-01' },
  { id: 'med-3', name: 'finance_dashboard.png', url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80', size: '84 KB', uploadedAt: '2026-01-15' },
  { id: 'med-4', name: 'pwa_banner.jpg', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80', size: '210 KB', uploadedAt: '2026-06-01' }
];

// Helper to initialize local storage
const getLocalStorage = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultValue;
  }
};

const setLocalStorage = (key: string, value: any) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export class Database {
  static getProducts(): Product[] {
    return getLocalStorage('cs_products', DEFAULT_PRODUCTS);
  }

  static saveProducts(products: Product[]) {
    setLocalStorage('cs_products', products);
  }

  static getCategories(): Category[] {
    return getLocalStorage('cs_categories', DEFAULT_CATEGORIES);
  }

  static saveCategories(categories: Category[]) {
    setLocalStorage('cs_categories', categories);
  }

  static getBlogs(): Blog[] {
    return getLocalStorage('cs_blogs', DEFAULT_BLOGS);
  }

  static saveBlogs(blogs: Blog[]) {
    setLocalStorage('cs_blogs', blogs);
  }

  static getSettings(): SiteSettings {
    return getLocalStorage('cs_settings', DEFAULT_SETTINGS);
  }

  static saveSettings(settings: SiteSettings) {
    setLocalStorage('cs_settings', settings);
  }

  static getReviews(): Review[] {
    return getLocalStorage('cs_reviews', DEFAULT_REVIEWS);
  }

  static saveReviews(reviews: Review[]) {
    setLocalStorage('cs_reviews', reviews);
  }

  static getMedia(): MediaItem[] {
    return getLocalStorage('cs_media', DEFAULT_MEDIA);
  }

  static saveMedia(media: MediaItem[]) {
    setLocalStorage('cs_media', media);
  }

  static getTrash(): TrashItem[] {
    return getLocalStorage('cs_trash', []);
  }

  static saveTrash(trash: TrashItem[]) {
    setLocalStorage('cs_trash', trash);
  }

  // Database mutations with undo logger
  static lastDeletedItem: { data: any; type: 'product' | 'blog' | 'category' } | null = null;

  static deleteProduct(id: string): string {
    const products = this.getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return 'Product not found';

    // Save to lastDeleted for immediate undo toast
    this.lastDeletedItem = { data: product, type: 'product' };

    // Move to Trash collection
    const trash = this.getTrash();
    const trashItem: TrashItem = {
      id: `trash-${Date.now()}`,
      type: 'product',
      originalData: product,
      deletedAt: new Date().toISOString()
    };
    this.saveTrash([...trash, trashItem]);

    // Remove from active
    this.saveProducts(products.filter(p => p.id !== id));
    return 'Item deleted.';
  }

  static deleteBlog(id: string): string {
    const blogs = this.getBlogs();
    const blog = blogs.find(b => b.id === id);
    if (!blog) return 'Blog not found';

    this.lastDeletedItem = { data: blog, type: 'blog' };

    const trash = this.getTrash();
    const trashItem: TrashItem = {
      id: `trash-${Date.now()}`,
      type: 'blog',
      originalData: blog,
      deletedAt: new Date().toISOString()
    };
    this.saveTrash([...trash, trashItem]);

    this.saveBlogs(blogs.filter(b => b.id !== id));
    return 'Item deleted.';
  }

  static deleteCategory(id: string): string {
    const categories = this.getCategories();
    const category = categories.find(c => c.id === id);
    if (!category) return 'Category not found';

    this.lastDeletedItem = { data: category, type: 'category' };

    const trash = this.getTrash();
    const trashItem: TrashItem = {
      id: `trash-${Date.now()}`,
      type: 'category',
      originalData: category,
      deletedAt: new Date().toISOString()
    };
    this.saveTrash([...trash, trashItem]);

    this.saveCategories(categories.filter(c => c.id !== id));
    return 'Item deleted.';
  }

  static undoLastDelete(): { success: boolean; type?: string; name?: string } {
    if (!this.lastDeletedItem) return { success: false };
    const { data, type } = this.lastDeletedItem;

    if (type === 'product') {
      const products = this.getProducts();
      this.saveProducts([...products, data]);
    } else if (type === 'blog') {
      const blogs = this.getBlogs();
      this.saveBlogs([...blogs, data]);
    } else if (type === 'category') {
      const categories = this.getCategories();
      this.saveCategories([...categories, data]);
    }

    // Remove from trash as well
    const trash = this.getTrash();
    const updatedTrash = trash.filter(item => item.originalData.id !== data.id);
    this.saveTrash(updatedTrash);

    this.lastDeletedItem = null;
    return { success: true, type, name: data.name || data.title };
  }

  static restoreFromTrash(trashItemId: string): boolean {
    const trash = this.getTrash();
    const item = trash.find(t => t.id === trashItemId);
    if (!item) return false;

    const data = item.originalData;
    if (item.type === 'product') {
      const products = this.getProducts();
      this.saveProducts([...products, data]);
    } else if (item.type === 'blog') {
      const blogs = this.getBlogs();
      this.saveBlogs([...blogs, data]);
    } else if (item.type === 'category') {
      const categories = this.getCategories();
      this.saveCategories([...categories, data]);
    }

    this.saveTrash(trash.filter(t => t.id !== trashItemId));
    return true;
  }

  static permanentDeleteFromTrash(trashItemId: string): boolean {
    const trash = this.getTrash();
    const originalLength = trash.length;
    const updatedTrash = trash.filter(t => t.id !== trashItemId);
    this.saveTrash(updatedTrash);
    return updatedTrash.length < originalLength;
  }

  static getSitemap(): string {
    const products = this.getProducts().filter(p => p.status === 'Published');
    const blogs = this.getBlogs().filter(b => b.status === 'Published');
    const categories = this.getCategories();
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    
    // Core pages
    const baseUrl = window.location.origin;
    const staticPages = ['', '/products', '/blog', '/about', '/contact'];
    staticPages.forEach(p => {
      xml += `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    });

    // Products
    products.forEach(p => {
      xml += `  <url>\n    <loc>${baseUrl}/products/${p.id}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });

    // Categories
    categories.forEach(c => {
      xml += `  <url>\n    <loc>${baseUrl}/categories/${c.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
    });

    // Blogs
    blogs.forEach(b => {
      xml += `  <url>\n    <loc>${baseUrl}/blog/${b.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;
    return xml;
  }

  static generateSupabaseDDL(): string {
    return `-- Cozy Sheets PostgreSQL Schema for Supabase
-- Create tables

-- 1. Create Users Table (maps to Supabase Auth UUID)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Categories Table
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE
);

-- 3. Create Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  description TEXT NOT NULL,
  category_id TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
  version TEXT NOT NULL,
  features TEXT[] NOT NULL DEFAULT '{}',
  thumbnail TEXT NOT NULL,
  screenshots TEXT[] NOT NULL DEFAULT '{}',
  demo_link TEXT,
  buy_link TEXT NOT NULL,
  status TEXT CHECK (status IN ('Published', 'Draft', 'Archived')) DEFAULT 'Published' NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  changelog JSONB NOT NULL DEFAULT '[]'::jsonb
);

-- 4. Create Blogs Table
CREATE TABLE IF NOT EXISTS public.blogs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  featured_image TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT CHECK (status IN ('Published', 'Draft')) DEFAULT 'Published' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Create Settings Table (stores logo, about text, socials etc. in a single global configuration row)
CREATE TABLE IF NOT EXISTS public.settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  site_name TEXT NOT NULL DEFAULT 'Cozy Sheets',
  logo TEXT NOT NULL,
  primary_color TEXT NOT NULL DEFAULT '#2563eb',
  footer_text TEXT NOT NULL,
  about_text TEXT NOT NULL,
  contact_details JSONB NOT NULL,
  seo_settings JSONB NOT NULL,
  CONSTRAINT single_row CHECK (id = 1)
);

-- 6. Create Reviews Table
CREATE TABLE IF NOT EXISTS public.reviews (
  id TEXT PRIMARY KEY,
  product_id TEXT REFERENCES public.products(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5) NOT NULL,
  comment TEXT NOT NULL,
  date TEXT NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Create Policies (Read-Only for Anonymous public, Write for Admin Users only)
CREATE POLICY "Allow public read-only access to products" ON public.products FOR SELECT USING (status = 'Published');
CREATE POLICY "Allow public read-only access to blogs" ON public.blogs FOR SELECT USING (status = 'Published');
CREATE POLICY "Allow public read-only access to categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to settings" ON public.settings FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to reviews" ON public.reviews FOR SELECT USING (true);

-- Insert sample categories
INSERT INTO public.categories (id, name, slug) VALUES
('cat-1', 'Business Systems', 'business-systems'),
('cat-2', 'Water Station Systems', 'water-station'),
('cat-3', 'Gas Station Systems', 'gas-station'),
('cat-4', 'Finance Trackers', 'finance-trackers'),
('cat-5', 'Inventory Systems', 'inventory-systems'),
('cat-6', 'PWA Templates', 'pwa-templates'),
('cat-7', 'Spreadsheet Templates', 'spreadsheet-templates')
ON CONFLICT DO NOTHING;
`;
  }
}
export const adminCredentials = {
  email: 'admin@cozysheets.com',
  password: 'admin'
};
export const getAdminAuth = () => {
  const isAuth = localStorage.getItem('cs_admin_auth') === 'true';
  return isAuth;
};
export const setAdminAuth = (auth: boolean) => {
  localStorage.setItem('cs_admin_auth', auth ? 'true' : 'false');
};
export const getVisitorStats = () => {
  const stats = getLocalStorage('cs_stats', {
    totalVisitors: 1248,
    viewsProduct1: 452,
    viewsProduct2: 231,
    viewsProduct3: 189,
    viewsTotal: 872
  });
  return stats;
};
export const incrementVisitorStats = (key: 'totalVisitors' | 'viewsProduct1' | 'viewsProduct2' | 'viewsProduct3' | 'viewsTotal') => {
  const stats = getVisitorStats();
  stats[key] = (stats[key] || 0) + 1;
  setLocalStorage('cs_stats', stats);
};
