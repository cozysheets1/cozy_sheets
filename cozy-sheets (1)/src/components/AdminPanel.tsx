import React, { useState, useRef } from 'react';
import { 
  Plus, Edit2, Trash2, Copy, Archive, CheckCircle, Eye, RefreshCw, 
  Settings, FolderPlus, Newspaper, Image as ImageIcon, Database, 
  Trash, RotateCcw, AlertTriangle, Shield, Check, X, FileText, Globe, 
  Link as LinkIcon, DollarSign, List, BarChart3, ChevronRight 
} from 'lucide-react';
import { Product, Blog, Category, SiteSettings, MediaItem, TrashItem, CurrencyCode, formatCurrency } from '../types.ts';
import { Database as DB, adminCredentials } from '../lib/db.ts';

interface AdminPanelProps {
  products: Product[];
  categories: Category[];
  blogs: Blog[];
  settings: SiteSettings;
  media: MediaItem[];
  trash: TrashItem[];
  visitorStats: any;
  currency: CurrencyCode;
  onUpdateProducts: (products: Product[]) => void;
  onUpdateBlogs: (blogs: Blog[]) => void;
  onUpdateCategories: (categories: Category[]) => void;
  onUpdateSettings: (settings: SiteSettings) => void;
  onUpdateMedia: (media: MediaItem[]) => void;
  onUpdateTrash: (trash: TrashItem[]) => void;
  triggerUndoToast: (message: string) => void;
  onLogout: () => void;
}

export default function AdminPanel({
  products,
  categories,
  blogs,
  settings,
  media,
  trash,
  visitorStats,
  currency,
  onUpdateProducts,
  onUpdateBlogs,
  onUpdateCategories,
  onUpdateSettings,
  onUpdateMedia,
  onUpdateTrash,
  triggerUndoToast,
  onLogout
}: AdminPanelProps) {
  // Navigation tabs in admin panel
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'products' | 'blogs' | 'categories' | 'settings' | 'media' | 'trash'>('dashboard');

  // Editing & adding modals/forms
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<Blog> | null>(null);
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  // Search filter
  const [adminProductSearch, setAdminProductSearch] = useState('');

  // Media presets
  const MEDIA_PRESETS = [
    { name: 'Water PWA Blue', url: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=400&q=80' },
    { name: 'Gas Calibration', url: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=400&q=80' },
    { name: 'Finance Ledger Grid', url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80' },
    { name: 'SaaS Dashboard Screen', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
    { name: 'Customer Database', url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80' }
  ];

  // Simulated Media Upload reference
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- ACTIONS ---

  // Product Actions
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.price) return;

    let updatedProducts = [...products];
    const isNew = !editingProduct.id;
    const finalProduct: Product = {
      id: editingProduct.id || `prod-${Date.now()}`,
      name: editingProduct.name,
      price: Number(editingProduct.price),
      description: editingProduct.description || '',
      category: editingProduct.category || categories[0]?.id || 'cat-1',
      version: editingProduct.version || '1.0.0',
      features: editingProduct.features || [],
      thumbnail: editingProduct.thumbnail || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80',
      screenshots: editingProduct.screenshots || [],
      demoLink: editingProduct.demoLink,
      buyLink: editingProduct.buyLink || '#',
      status: editingProduct.status || 'Draft',
      tags: editingProduct.tags || [],
      changelog: editingProduct.changelog || [{ version: editingProduct.version || '1.0.0', date: new Date().toISOString().split('T')[0], changes: ['Initial release of system.'] }]
    };

    if (isNew) {
      updatedProducts.push(finalProduct);
    } else {
      updatedProducts = updatedProducts.map(p => p.id === finalProduct.id ? finalProduct : p);
    }

    DB.saveProducts(updatedProducts);
    onUpdateProducts(updatedProducts);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    const res = DB.deleteProduct(id);
    onUpdateProducts(DB.getProducts());
    onUpdateTrash(DB.getTrash());
    triggerUndoToast(res);
  };

  const handleDuplicateProduct = (prod: Product) => {
    const newProd: Product = {
      ...prod,
      id: `prod-${Date.now()}`,
      name: `${prod.name} (Copy)`,
      status: 'Draft'
    };
    const updated = [...products, newProd];
    DB.saveProducts(updated);
    onUpdateProducts(updated);
  };

  // Blog Actions
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog?.title) return;

    let updatedBlogs = [...blogs];
    const isNew = !editingBlog.id;
    const finalBlog: Blog = {
      id: editingBlog.id || `blog-${Date.now()}`,
      title: editingBlog.title,
      slug: editingBlog.slug || editingBlog.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      content: editingBlog.content || '',
      featuredImage: editingBlog.featuredImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      category: editingBlog.category || 'General',
      status: editingBlog.status || 'Draft',
      createdAt: editingBlog.createdAt || new Date().toISOString().split('T')[0]
    };

    if (isNew) {
      updatedBlogs.push(finalBlog);
    } else {
      updatedBlogs = updatedBlogs.map(b => b.id === finalBlog.id ? finalBlog : b);
    }

    DB.saveBlogs(updatedBlogs);
    onUpdateBlogs(updatedBlogs);
    setEditingBlog(null);
  };

  const handleDeleteBlog = (id: string) => {
    const res = DB.deleteBlog(id);
    onUpdateBlogs(DB.getBlogs());
    onUpdateTrash(DB.getTrash());
    triggerUndoToast(res);
  };

  // Category Actions
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    const newCat: Category = {
      id: editingCategory?.id || `cat-${Date.now()}`,
      name: newCategoryName.trim(),
      slug: newCategoryName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    };

    let updated = [...categories];
    if (editingCategory?.id) {
      updated = updated.map(c => c.id === newCat.id ? newCat : c);
    } else {
      updated.push(newCat);
    }

    DB.saveCategories(updated);
    onUpdateCategories(updated);
    setNewCategoryName('');
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    const res = DB.deleteCategory(id);
    onUpdateCategories(DB.getCategories());
    onUpdateTrash(DB.getTrash());
    triggerUndoToast(res);
  };

  // Settings Actions
  const handleSaveSettings = (field: keyof SiteSettings, value: any) => {
    const updated = { ...settings, [field]: value };
    DB.saveSettings(updated);
    onUpdateSettings(updated);
  };

  const handleSaveContactDetails = (field: string, value: string) => {
    const updated = {
      ...settings,
      contactDetails: {
        ...settings.contactDetails,
        [field]: value
      }
    };
    DB.saveSettings(updated);
    onUpdateSettings(updated);
  };

  const handleSaveSEOSettings = (field: string, value: string) => {
    const updated = {
      ...settings,
      seo: {
        ...settings.seo,
        [field]: value
      }
    };
    DB.saveSettings(updated);
    onUpdateSettings(updated);
  };

  // Media Actions
  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: base64Url,
        size: `${Math.round(file.size / 1024)} KB`,
        uploadedAt: new Date().toISOString().split('T')[0]
      };
      const updated = [newItem, ...media];
      DB.saveMedia(updated);
      onUpdateMedia(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      if (editingProduct) {
        setEditingProduct({ ...editingProduct, thumbnail: base64Url });
      }
      
      // Auto-save to Media Vault so they can reuse it
      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: base64Url,
        size: `${Math.round(file.size / 1024)} KB`,
        uploadedAt: new Date().toISOString().split('T')[0]
      };
      const updated = [newItem, ...media];
      DB.saveMedia(updated);
      onUpdateMedia(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleBlogImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      if (editingBlog) {
        setEditingBlog({ ...editingBlog, featuredImage: base64Url });
      }
      
      // Auto-save to Media Vault so they can reuse it
      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: base64Url,
        size: `${Math.round(file.size / 1024)} KB`,
        uploadedAt: new Date().toISOString().split('T')[0]
      };
      const updated = [newItem, ...media];
      DB.saveMedia(updated);
      onUpdateMedia(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      handleSaveSettings('logo', base64Url);
      
      // Auto-save to Media Vault so they can reuse it
      const newItem: MediaItem = {
        id: `med-${Date.now()}`,
        name: file.name,
        url: base64Url,
        size: `${Math.round(file.size / 1024)} KB`,
        uploadedAt: new Date().toISOString().split('T')[0]
      };
      const updated = [newItem, ...media];
      DB.saveMedia(updated);
      onUpdateMedia(updated);
    };
    reader.readAsDataURL(file);
  };

  const handleAddPresetMedia = (preset: { name: string; url: string }) => {
    const newItem: MediaItem = {
      id: `med-${Date.now()}`,
      name: `${preset.name.toLowerCase().replace(/\s+/g, '_')}.jpg`,
      url: preset.url,
      size: '124 KB',
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    const updated = [newItem, ...media];
    DB.saveMedia(updated);
    onUpdateMedia(updated);
  };

  const handleDeleteMedia = (id: string) => {
    const updated = media.filter(m => m.id !== id);
    DB.saveMedia(updated);
    onUpdateMedia(updated);
  };

  // Trash actions
  const handleRestoreFromTrash = (trashId: string) => {
    const success = DB.restoreFromTrash(trashId);
    if (success) {
      onUpdateProducts(DB.getProducts());
      onUpdateBlogs(DB.getBlogs());
      onUpdateCategories(DB.getCategories());
      onUpdateTrash(DB.getTrash());
    }
  };

  const handlePermanentDelete = (trashId: string) => {
    const success = DB.permanentDeleteFromTrash(trashId);
    if (success) {
      onUpdateTrash(DB.getTrash());
    }
  };

  // Helper stats
  const totalProducts = products.length;
  const totalBlogs = blogs.length;
  const activeProductsCount = products.filter(p => p.status === 'Published').length;

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col md:flex-row antialiased">
      
      {/* Sidebar - Shopify & Stripe Style */}
      <aside className="w-full md:w-56 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-4.5 w-4.5 text-blue-500" />
            <span className="font-display font-bold text-xs text-white tracking-wider uppercase font-mono">Workspace Admin</span>
          </div>
          <button 
            onClick={onLogout}
            className="text-[10px] text-red-400 hover:text-red-300 font-mono underline cursor-pointer"
          >
            Logout
          </button>
        </div>

        {/* Admin Navigation */}
        <nav className="p-2 space-y-0.5 flex-1 text-[11.5px] font-medium font-mono">
          <button
            onClick={() => { setActiveSubTab('dashboard'); setEditingProduct(null); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'dashboard' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <BarChart3 className="h-4 w-4" />
            Dashboard
          </button>
          <button
            onClick={() => { setActiveSubTab('products'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'products' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <List className="h-4 w-4" />
            Products ({totalProducts})
          </button>
          <button
            onClick={() => { setActiveSubTab('blogs'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'blogs' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <Newspaper className="h-4 w-4" />
            Blogs ({totalBlogs})
          </button>
          <button
            onClick={() => { setActiveSubTab('categories'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'categories' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <FolderPlus className="h-4 w-4" />
            Categories
          </button>
          <button
            onClick={() => { setActiveSubTab('media'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'media' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <ImageIcon className="h-4 w-4" />
            Media Library
          </button>
          <button
            onClick={() => { setActiveSubTab('settings'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'settings' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <Settings className="h-4 w-4" />
            SEO & System Settings
          </button>
          <button
            onClick={() => { setActiveSubTab('trash'); }}
            className={`w-full flex items-center gap-2 px-3 py-1.5 rounded transition-all text-left cursor-pointer ${activeSubTab === 'trash' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
          >
            <Trash className="h-4 w-4" />
            Trash System ({trash.length})
          </button>
        </nav>

        <div className="p-3 border-t border-slate-800 text-[10px] font-mono text-slate-500 space-y-1 bg-slate-950/40">
          <div>Logged: {adminCredentials.email}</div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
            Local DB Persisted
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 p-5 overflow-y-auto max-w-6xl">
        
        {/* SUB TAB: DASHBOARD */}
        {activeSubTab === 'dashboard' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">System Performance & Live Logs</h2>
                <p className="text-[11px] text-slate-500">Real-time marketplace monitoring, visitors and views counters.</p>
              </div>
              <div className="text-xs font-mono text-slate-400 bg-white border border-gray-100 py-1 px-2.5 rounded">
                Refreshed: {new Date().toLocaleTimeString()}
              </div>
            </div>

            {/* Metrics Bento Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-white border border-gray-200 rounded p-3 shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Total Catalog Items</span>
                <span className="text-lg font-display font-bold text-slate-900 block mt-1">{totalProducts}</span>
                <span className="text-[9px] font-mono text-slate-500 mt-1 block">Active ({activeProductsCount}) • Archived ({products.filter(p => p.status === 'Archived').length})</span>
              </div>
              <div className="bg-white border border-gray-200 rounded p-3 shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Total Articles Published</span>
                <span className="text-lg font-display font-bold text-slate-900 block mt-1">{totalBlogs}</span>
                <span className="text-[9px] font-mono text-slate-500 mt-1 block">Drafts ({blogs.filter(b => b.status === 'Draft').length})</span>
              </div>
              <div className="bg-white border border-gray-200 rounded p-3 shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Unique Visitors (Month)</span>
                <span className="text-lg font-display font-bold text-slate-900 block mt-1">{visitorStats.totalVisitors}</span>
                <span className="text-[9px] font-mono text-emerald-600 mt-1 block">↑ 14.2% Growth Week</span>
              </div>
              <div className="bg-white border border-gray-200 rounded p-3 shadow-xs">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Aggregate Catalog Hits</span>
                <span className="text-lg font-display font-bold text-slate-900 block mt-1">{visitorStats.viewsTotal}</span>
                <span className="text-[9px] font-mono text-slate-500 mt-1 block">Avg view time: 2m 42s</span>
              </div>
            </div>

            {/* View Statistics and Tables */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Product Views Table */}
              <div className="bg-white border border-gray-200 rounded shadow-xs md:col-span-2 overflow-hidden">
                <div className="border-b border-gray-100 p-3 bg-slate-50/50 flex items-center justify-between">
                  <h3 className="font-display font-bold text-xs text-slate-900">Digital Product Views & Conversion</h3>
                  <span className="text-[9px] bg-blue-50 text-blue-600 font-mono px-2 py-0.5 rounded">Real-Time</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr className="border-b border-gray-100 bg-slate-50 font-mono text-slate-500 text-[10px]">
                        <th className="p-2.5">System Name</th>
                        <th className="p-2.5">Category</th>
                        <th className="p-2.5">Price</th>
                        <th className="p-2.5 text-right">Views</th>
                        <th className="p-2.5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.map((item, index) => {
                        const fakeViews = index === 0 ? visitorStats.viewsProduct1 : index === 1 ? visitorStats.viewsProduct2 : index === 2 ? visitorStats.viewsProduct3 : 12;
                        return (
                          <tr key={item.id} className="hover:bg-slate-50">
                            <td className="p-2.5 font-medium text-slate-900 truncate max-w-[200px]">{item.name}</td>
                            <td className="p-2.5 font-mono text-slate-500">
                              {categories.find(c => c.id === item.category)?.name || 'General'}
                            </td>
                            <td className="p-2.5 font-mono text-slate-900">{formatCurrency(item.price, currency)}</td>
                            <td className="p-2.5 text-right font-mono font-bold text-slate-600">{fakeViews}</td>
                            <td className="p-2.5 text-right">
                              <span className={`inline-block text-[9px] px-1.5 py-0.5 rounded font-mono ${
                                item.status === 'Published' ? 'bg-emerald-50 text-emerald-700' : 
                                item.status === 'Draft' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Server-Side & PWA Status */}
              <div className="bg-white border border-gray-200 rounded p-4 shadow-xs space-y-4">
                <h3 className="font-display font-bold text-xs text-slate-900">Database Engine Configuration</h3>
                
                <div className="space-y-3 text-[11px] font-mono">
                  <div className="bg-slate-50 p-2.5 rounded border border-gray-100 space-y-1">
                    <span className="text-slate-400 block text-[9px]">ENGINE BACKEND:</span>
                    <span className="text-slate-800 font-bold block">IndexedDB / LocalStorage Cache</span>
                    <span className="text-[10px] text-slate-500">Auto-syncs offline queue transactions.</span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded border border-gray-100 space-y-1">
                    <span className="text-slate-400 block text-[9px]">SUPABASE AUTOCONNECT:</span>
                    <span className="text-slate-800 font-bold flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500 inline-block animate-pulse" />
                      Ready to Sync Schema
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-1">Export tables to your remote DB inside System Settings tab.</span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded border border-gray-100 space-y-1">
                    <span className="text-slate-400 block text-[9px]">SERVICE WORKER:</span>
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle className="h-3 w-3" /> ACTIVE & CACHING
                    </span>
                    <span className="text-[10px] text-slate-500">Offline PWA mode handles client load checks securely.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SUB TAB: PRODUCTS (CRUD LIST) */}
        {activeSubTab === 'products' && (
          <div className="space-y-4">
            
            {/* Header Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">Software & Sheets Catalog ({products.length})</h2>
                <p className="text-[11px] text-slate-500">Add, duplicate, edit, preview, and delete custom marketplace systems.</p>
              </div>
              <button
                onClick={() => setEditingProduct({})}
                className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-mono text-[10.5px] font-bold px-3 py-1.5 rounded shadow-xs cursor-pointer transition-all"
              >
                <Plus className="h-3.5 w-3.5" /> ADD NEW PRODUCT
              </button>
            </div>

            {/* Inline Add / Edit Panel */}
            {editingProduct && (
              <form onSubmit={handleSaveProduct} className="bg-white border border-gray-200 rounded p-4 shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="font-display font-bold text-slate-900">
                    {editingProduct.id ? 'Edit System Record' : 'Record New Digital Product'}
                  </h3>
                  <button 
                    type="button" 
                    onClick={() => setEditingProduct(null)}
                    className="p-1 rounded hover:bg-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. AquaFlow Pro: Water Station POS"
                      value={editingProduct.name || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Price (USD) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      placeholder="49.00"
                      value={editingProduct.price || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Category *</label>
                    <select
                      value={editingProduct.category || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 bg-white"
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Version Indicator</label>
                    <input
                      type="text"
                      placeholder="e.g. 1.0.0"
                      value={editingProduct.version || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, version: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Demo Version Link</label>
                    <input
                      type="url"
                      placeholder="https://your-live-demo.com"
                      value={editingProduct.demoLink || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, demoLink: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Stripe Buy Link</label>
                    <input
                      type="url"
                      placeholder="https://buy.stripe.com/..."
                      value={editingProduct.buyLink || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, buyLink: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Thumbnail Image Link / Upload</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="URL or upload from device"
                        value={editingProduct.thumbnail || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, thumbnail: e.target.value })}
                        className="flex-1 rounded border border-gray-200 p-2 outline-none focus:border-blue-500"
                      />
                      <label className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10.5px] font-bold px-3 py-2 rounded flex items-center justify-center gap-1.5 transition-colors shrink-0">
                        <ImageIcon className="h-3.5 w-3.5" />
                        Device Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleProductImageUpload}
                        />
                      </label>
                    </div>
                    <div className="flex gap-1.5 mt-1.5 overflow-x-auto pb-1">
                      {media.slice(0, 4).map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setEditingProduct({ ...editingProduct, thumbnail: item.url })}
                          className="flex-none h-8 w-8 rounded border border-gray-200 overflow-hidden hover:border-blue-500"
                        >
                          <img src={item.url} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Gallery Screenshots (Comma separated urls)</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/photo-1, https://images.unsplash.com/photo-2"
                      value={editingProduct.screenshots?.join(', ') || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, screenshots: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono text-[10.5px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Detailed Description</label>
                  <textarea
                    rows={3}
                    placeholder="Describe the software utilities, templates, calculations, system requisites..."
                    value={editingProduct.description || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Bullet Point Features (One per line)</label>
                    <textarea
                      rows={3}
                      placeholder="Fully installable PWA with offline capacity&#10;Includes Google Sheets auto-calculated charts&#10;No VBA scripting required"
                      value={editingProduct.features?.join('\n') || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, features: e.target.value.split('\n').filter(Boolean) })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Tags (Comma separated)</label>
                    <input
                      type="text"
                      placeholder="pwa, water station, finance, gas station"
                      value={editingProduct.tags?.join(', ') || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />

                    <div className="mt-2.5">
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Status</label>
                      <div className="flex gap-4">
                        {['Published', 'Draft', 'Archived'].map(statusVal => (
                          <label key={statusVal} className="flex items-center gap-1 text-[11px] font-mono cursor-pointer">
                            <input
                              type="radio"
                              name="product-status"
                              checked={(editingProduct.status || 'Draft') === statusVal}
                              onChange={() => setEditingProduct({ ...editingProduct, status: statusVal as any })}
                            />
                            {statusVal}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="border border-gray-200 hover:bg-gray-50 text-slate-600 px-3 py-1.5 rounded font-mono text-[10.5px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-mono text-[10.5px] font-bold"
                  >
                    {editingProduct.id ? 'Save Changes' : 'Register Product'}
                  </button>
                </div>
              </form>
            )}

            {/* Catalog List Table */}
            <div className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden text-xs">
              
              <div className="p-3 border-b border-gray-100 bg-slate-50/50 flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  placeholder="Filter products locally..."
                  value={adminProductSearch}
                  onChange={(e) => setAdminProductSearch(e.target.value)}
                  className="rounded border border-gray-200 px-2.5 py-1 text-[11px] outline-none max-w-xs focus:border-blue-500 bg-white"
                />
                <span className="text-[10px] font-mono text-slate-400">Showing {products.length} entries</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 bg-slate-50 font-mono text-slate-500 text-[10px]">
                      <th className="p-2.5">Thumbnail</th>
                      <th className="p-2.5">Product Name</th>
                      <th className="p-2.5">Price</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Version</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-sans">
                    {products
                      .filter(p => p.name.toLowerCase().includes(adminProductSearch.toLowerCase()))
                      .map((p) => {
                        return (
                          <tr key={p.id} className="hover:bg-slate-50/60">
                            <td className="p-2.5">
                              <img
                                src={p.thumbnail}
                                alt="thumb"
                                referrerPolicy="no-referrer"
                                className="h-9 w-9 rounded object-cover border border-gray-200"
                              />
                            </td>
                            <td className="p-2.5 max-w-[240px]">
                              <div className="font-medium text-slate-900 truncate leading-tight">{p.name}</div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {p.tags.slice(0, 3).map(t => (
                                  <span key={t} className="text-[9px] font-mono bg-gray-100 text-slate-500 px-1 py-0.2 rounded">{t}</span>
                                ))}
                              </div>
                            </td>
                            <td className="p-2.5 font-mono font-bold text-slate-900">{formatCurrency(p.price, currency)}</td>
                            <td className="p-2.5 font-mono text-slate-500 text-[10.5px]">
                              {categories.find(c => c.id === p.category)?.name || 'General'}
                            </td>
                            <td className="p-2.5 font-mono text-slate-600">{p.version}</td>
                            <td className="p-2.5">
                              <span className={`inline-block text-[9.5px] px-2 py-0.5 rounded-full font-mono ${
                                p.status === 'Published' ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-100' : 
                                p.status === 'Draft' ? 'bg-amber-50 text-amber-700 font-bold border border-amber-100' : 'bg-gray-100 text-gray-700 border border-gray-200'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="p-2.5 text-right font-mono text-[10.5px]">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => setEditingProduct(p)}
                                  className="p-1 hover:bg-slate-100 text-slate-600 rounded flex items-center gap-0.5 cursor-pointer"
                                  title="Edit Product"
                                >
                                  <Edit2 className="h-3 w-3" /> Edit
                                </button>
                                <button
                                  onClick={() => handleDuplicateProduct(p)}
                                  className="p-1 hover:bg-slate-100 text-blue-600 rounded flex items-center gap-0.5 cursor-pointer"
                                  title="Duplicate"
                                >
                                  <Copy className="h-3 w-3" /> Duplicate
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="p-1 hover:bg-red-50 text-red-500 rounded flex items-center gap-0.5 cursor-pointer"
                                  title="Delete Product"
                                >
                                  <Trash2 className="h-3 w-3" /> Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SUB TAB: BLOGS (COMPLETE ARTICLES SYSTEM) */}
        {activeSubTab === 'blogs' && (
          <div className="space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">Marketplace Articles & Manuals ({blogs.length})</h2>
                <p className="text-[11px] text-slate-500">Draft or publish informative tutorials, system reviews, and guides.</p>
              </div>
              <button
                onClick={() => setEditingBlog({})}
                className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-mono text-[10.5px] font-bold px-3 py-1.5 rounded shadow-xs cursor-pointer transition-all"
              >
                <Plus className="h-3.5 w-3.5" /> COMPOSE ARTICLE
              </button>
            </div>

            {/* Edit / Compose form */}
            {editingBlog && (
              <form onSubmit={handleSaveBlog} className="bg-white border border-gray-200 rounded p-4 shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="font-display font-bold text-slate-900">
                    {editingBlog.id ? 'Edit Article Draft' : 'Compose Technical Article'}
                  </h3>
                  <button type="button" onClick={() => setEditingBlog(null)} className="p-1 hover:bg-gray-100 rounded">
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Article Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. How to Calibrate Petrol Station Tanks"
                      value={editingBlog.title || ''}
                      onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Slug (URL Route) *</label>
                    <input
                      type="text"
                      placeholder="calibrate-petrol-station-tanks"
                      value={editingBlog.slug || ''}
                      onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Category Group</label>
                    <input
                      type="text"
                      placeholder="e.g. Business Systems"
                      value={editingBlog.category || ''}
                      onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Featured Banner Image / Upload</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Image url link or upload"
                        value={editingBlog.featuredImage || ''}
                        onChange={(e) => setEditingBlog({ ...editingBlog, featuredImage: e.target.value })}
                        className="flex-1 rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono text-[10.5px]"
                      />
                      <label className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10.5px] font-bold px-3 py-2 rounded flex items-center justify-center gap-1.5 transition-colors shrink-0">
                        <ImageIcon className="h-3.5 w-3.5" />
                        Device Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleBlogImageUpload}
                        />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Publication Status</label>
                    <div className="flex gap-4 mt-2">
                      {['Published', 'Draft'].map(stVal => (
                        <label key={stVal} className="flex items-center gap-1 font-mono text-[11px] cursor-pointer">
                          <input
                            type="radio"
                            name="blog-status"
                            checked={(editingBlog.status || 'Draft') === stVal}
                            onChange={() => setEditingBlog({ ...editingBlog, status: stVal as any })}
                          />
                          {stVal}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Article Content (Markdown supported)</label>
                  <textarea
                    rows={8}
                    required
                    placeholder="Input detailed guide description. Support ## headers, bolding **text**, list item logs..."
                    value={editingBlog.content || ''}
                    onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                    className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono text-[11px] leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="border border-gray-200 hover:bg-gray-50 text-slate-600 px-3 py-1.5 rounded font-mono text-[10.5px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded font-mono text-[10.5px] font-bold"
                  >
                    Save Article
                  </button>
                </div>
              </form>
            )}

            {/* Articles Table list */}
            <div className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 bg-slate-50 font-mono text-slate-500 text-[10px]">
                    <th className="p-2.5">Banner</th>
                    <th className="p-2.5">Article Title</th>
                    <th className="p-2.5">Route Slug</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Created Date</th>
                    <th className="p-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-sans">
                  {blogs.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="p-2.5">
                        <img
                          src={b.featuredImage}
                          alt="thumb"
                          referrerPolicy="no-referrer"
                          className="h-9 w-14 rounded object-cover border border-gray-200"
                        />
                      </td>
                      <td className="p-2.5 font-medium text-slate-900 max-w-[200px] truncate">{b.title}</td>
                      <td className="p-2.5 font-mono text-slate-500 text-[10px] truncate max-w-[150px]">/{b.slug}</td>
                      <td className="p-2.5 font-mono text-slate-600">{b.category}</td>
                      <td className="p-2.5 font-mono text-slate-400 text-[10.5px]">{b.createdAt}</td>
                      <td className="p-2.5 text-right font-mono">
                        <div className="flex items-center justify-end gap-2 text-[10.5px]">
                          <button
                            onClick={() => setEditingBlog(b)}
                            className="p-1 hover:bg-slate-100 text-slate-600 rounded flex items-center gap-0.5 cursor-pointer"
                          >
                            <Edit2 className="h-3 w-3" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(b.id)}
                            className="p-1 hover:bg-red-50 text-red-500 rounded flex items-center gap-0.5 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* SUB TAB: CATEGORIES */}
        {activeSubTab === 'categories' && (
          <div className="space-y-4">
            
            <div className="border-b border-gray-200 pb-3">
              <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">Marketplace Category Directory</h2>
              <p className="text-[11px] text-slate-500">Group templates and PWAs by operations or station structures.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Category form */}
              <div className="bg-white border border-gray-200 rounded p-4 shadow-xs space-y-3 h-fit text-xs">
                <h3 className="font-display font-bold text-slate-900">
                  {editingCategory ? 'Edit Category Item' : 'Create New Category'}
                </h3>
                
                <form onSubmit={handleSaveCategory} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Category Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fleet Trackers"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded font-mono text-[10px] font-bold"
                    >
                      {editingCategory ? 'Update Item' : 'Add Category'}
                    </button>
                    {editingCategory && (
                      <button
                        type="button"
                        onClick={() => { setEditingCategory(null); setNewCategoryName(''); }}
                        className="border border-gray-200 hover:bg-gray-50 text-slate-500 px-2 py-1.5 rounded"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Category list */}
              <div className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden text-xs md:col-span-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 bg-slate-50 font-mono text-slate-500 text-[10px]">
                      <th className="p-2.5">Category Name</th>
                      <th className="p-2.5">URL Slug</th>
                      <th className="p-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {categories.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="p-2.5 font-medium text-slate-900">{c.name}</td>
                        <td className="p-2.5 font-mono text-slate-400">/categories/{c.slug}</td>
                        <td className="p-2.5 text-right font-mono">
                          <div className="flex items-center justify-end gap-2 text-[10.5px]">
                            <button
                              onClick={() => { setEditingCategory(c); setNewCategoryName(c.name); }}
                              className="p-1 hover:bg-slate-100 text-slate-600 rounded flex items-center gap-0.5 cursor-pointer"
                            >
                              <Edit2 className="h-3 w-3" /> Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCategory(c.id)}
                              className="p-1 hover:bg-red-50 text-red-500 rounded flex items-center gap-0.5 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

          </div>
        )}

        {/* SUB TAB: SETTINGS & SUPABASE EXPORTER */}
        {activeSubTab === 'settings' && (
          <div className="space-y-5">
            
            <div className="border-b border-gray-200 pb-3">
              <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">System & SEO Configurations</h2>
              <p className="text-[11px] text-slate-500">Edit branding layout, SEO tags, sitemaps, and remote Supabase SQL declarations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Left Column: Branding Settings */}
              <div className="bg-white border border-gray-200 rounded p-4 shadow-xs space-y-3.5 text-xs">
                <h3 className="font-display font-bold text-slate-900 border-b border-gray-100 pb-1.5 flex items-center gap-1.5">
                  <Settings className="h-4 w-4 text-blue-500" /> Branding & Footer text
                </h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Marketplace Platform Name</label>
                    <input
                      type="text"
                      value={settings.siteName}
                      onChange={(e) => handleSaveSettings('siteName', e.target.value)}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Branding Primary Color</label>
                      <div className="flex gap-1.5 items-center">
                        <input
                          type="color"
                          value={settings.primaryColor}
                          onChange={(e) => handleSaveSettings('primaryColor', e.target.value)}
                          className="h-8 w-8 rounded border border-gray-200 p-0.5 cursor-pointer"
                        />
                        <span className="font-mono text-slate-600 uppercase">{settings.primaryColor}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Logo Link / Upload</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Logo URL or upload"
                          value={settings.logo}
                          onChange={(e) => handleSaveSettings('logo', e.target.value)}
                          className="flex-1 rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono text-[10.5px]"
                        />
                        <label className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10.5px] font-bold px-3 py-2 rounded flex items-center justify-center gap-1.5 transition-colors shrink-0">
                          <ImageIcon className="h-3.5 w-3.5" />
                          Device Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleLogoUpload}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">About Us Intro Text</label>
                    <textarea
                      rows={3}
                      value={settings.aboutText}
                      onChange={(e) => handleSaveSettings('aboutText', e.target.value)}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Footer Copyright Text</label>
                    <input
                      type="text"
                      value={settings.footerText}
                      onChange={(e) => handleSaveSettings('footerText', e.target.value)}
                      className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <h3 className="font-display font-bold text-slate-900 border-b border-gray-100 pt-3 pb-1.5 flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-emerald-500" /> Contact Support Channels
                </h3>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Facebook URL</label>
                      <input
                        type="text"
                        value={settings.contactDetails.facebook}
                        onChange={(e) => handleSaveContactDetails('facebook', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Messenger Link</label>
                      <input
                        type="text"
                        value={settings.contactDetails.messenger}
                        onChange={(e) => handleSaveContactDetails('messenger', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Support Email</label>
                      <input
                        type="email"
                        value={settings.contactDetails.email}
                        onChange={(e) => handleSaveContactDetails('email', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Phone Line</label>
                      <input
                        type="text"
                        value={settings.contactDetails.phone}
                        onChange={(e) => handleSaveContactDetails('phone', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: SEO and PostgreSQL Schema exporter */}
              <div className="space-y-4">
                
                {/* SEO Settings */}
                <div className="bg-white border border-gray-200 rounded p-4 shadow-xs space-y-3 text-xs">
                  <h3 className="font-display font-bold text-slate-900 border-b border-gray-100 pb-1.5 flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-blue-500" /> Page SEO Meta-Tags
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Homepage Header Title</label>
                      <input
                        type="text"
                        value={settings.seo.pageTitle}
                        onChange={(e) => handleSaveSEOSettings('pageTitle', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Keywords (Comma listed)</label>
                      <input
                        type="text"
                        value={settings.seo.keywords}
                        onChange={(e) => handleSaveSEOSettings('keywords', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-mono text-[10px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">Page Meta Description</label>
                      <textarea
                        rows={2}
                        value={settings.seo.description}
                        onChange={(e) => handleSaveSEOSettings('description', e.target.value)}
                        className="w-full rounded border border-gray-200 p-2 outline-none focus:border-blue-500 font-sans"
                      />
                    </div>

                    <div className="bg-slate-50 border border-slate-100 p-2.5 rounded font-mono text-[10px] text-slate-500 space-y-1">
                      <div className="font-bold text-slate-700 flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Virtual XML Sitemap Ready
                      </div>
                      <p className="text-[9.5px]">Dynamically generated containing active digital categories, products and blog paths.</p>
                      <button
                        type="button"
                        onClick={() => {
                          const sitemap = DB.getSitemap();
                          navigator.clipboard.writeText(sitemap);
                          alert('XML Sitemap code copied to clipboard!');
                        }}
                        className="text-[9.5px] text-blue-600 hover:underline hover:text-blue-700 cursor-pointer"
                      >
                        Copy Sitemap Code (XML)
                      </button>
                    </div>
                  </div>
                </div>

                {/* PostgreSQL / Supabase Exporter */}
                <div className="bg-white border border-gray-200 rounded p-4 shadow-xs space-y-3.5 text-xs">
                  <h3 className="font-display font-bold text-slate-900 border-b border-gray-100 pb-1.5 flex items-center gap-1.5">
                    <Database className="h-4 w-4 text-emerald-500" /> Remote PostgreSQL / Supabase Schema
                  </h3>
                  <p className="text-slate-500 leading-normal text-[11px]">
                    To sync your Cozy Sheets store to your own external Supabase system, copy our compiled SQL DDL script and execute it in your Supabase SQL editor.
                  </p>

                  <div className="bg-slate-900 text-slate-300 font-mono text-[10px] p-2.5 rounded max-h-36 overflow-y-auto border border-slate-800">
                    <pre>{DB.generateSupabaseDDL()}</pre>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(DB.generateSupabaseDDL());
                      alert('PostgreSQL database creation script copied successfully!');
                    }}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-mono font-bold py-1.5 rounded flex items-center justify-center gap-1.5 cursor-pointer text-[10.5px]"
                  >
                    <Copy className="h-3.5 w-3.5" /> COPY POSTGRESQL DDL SCRIPT
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* SUB TAB: MEDIA LIBRARY */}
        {activeSubTab === 'media' && (
          <div className="space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">System Media Asset Vault</h2>
                <p className="text-[11px] text-slate-500">Upload custom logos, screenshots, and cover banners or select preconfigured images.</p>
              </div>

              {/* Real and Simulated Upload Buttons */}
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleSimulateUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-mono text-[10.5px] font-bold px-3 py-1.5 rounded shadow-xs cursor-pointer flex items-center gap-1"
                >
                  <Plus className="h-3.5 w-3.5" /> UPLOAD IMAGE
                </button>
              </div>
            </div>

            {/* Presets Grid */}
            <div className="bg-slate-100 border border-slate-200 p-3 rounded text-xs space-y-2">
              <span className="font-mono text-[10px] text-slate-500 uppercase block tracking-wider">Add High-Res Preset Assets</span>
              <div className="flex flex-wrap gap-2">
                {MEDIA_PRESETS.map(preset => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => handleAddPresetMedia(preset)}
                    className="bg-white hover:bg-slate-50 border border-gray-200 px-2 py-1 rounded text-[10px] font-medium text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Plus className="h-3 w-3 text-emerald-600" /> {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Media Items Catalog */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {media.map((item) => (
                <div key={item.id} className="bg-white border border-gray-200 rounded overflow-hidden shadow-xs relative group flex flex-col justify-between">
                  <div className="aspect-video w-full bg-slate-50 border-b border-gray-100 overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2 space-y-1 text-[10px] font-mono bg-slate-50/50">
                    <p className="text-slate-800 font-bold truncate block">{item.name}</p>
                    <div className="flex justify-between text-slate-400 text-[9.5px]">
                      <span>{item.size}</span>
                      <span>{item.uploadedAt}</span>
                    </div>
                  </div>

                  <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(item.url);
                        alert('Image URL copied!');
                      }}
                      className="p-1 bg-white hover:bg-gray-100 text-slate-700 rounded shadow-xs"
                      title="Copy URL link"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMedia(item.id)}
                      className="p-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-xs"
                      title="Permanently Delete"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* SUB TAB: TRASH SYSTEM */}
        {activeSubTab === 'trash' && (
          <div className="space-y-4">
            
            <div className="border-b border-gray-200 pb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 tracking-tight">Central Trash & Restore Desk ({trash.length})</h2>
                <p className="text-[11px] text-slate-500">Safely recover deleted products, blogs, and categories or purge them permanently.</p>
              </div>
            </div>

            {trash.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded p-12 text-center text-xs space-y-2">
                <Trash className="h-8 w-8 text-slate-300 mx-auto" />
                <p className="text-slate-500 font-medium">Your Trash Desk is empty.</p>
                <p className="text-[10px] text-slate-400">Items deleted from the active catalog will hold safely here.</p>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 bg-slate-50 font-mono text-slate-500 text-[10px]">
                      <th className="p-2.5">Item Name</th>
                      <th className="p-2.5">Asset Type</th>
                      <th className="p-2.5">Deleted Timestamp</th>
                      <th className="p-2.5 text-right font-mono">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {trash.map((item) => {
                      const data = item.originalData;
                      const titleText = data.name || data.title || 'Untitled Category';
                      return (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="p-2.5 font-medium text-slate-900 truncate max-w-[240px]">{titleText}</td>
                          <td className="p-2.5 font-mono text-slate-500 text-[10px]">
                            <span className="uppercase bg-slate-100 py-0.5 px-2 rounded">{item.type}</span>
                          </td>
                          <td className="p-2.5 font-mono text-slate-400 text-[10.5px]">{new Date(item.deletedAt).toLocaleString()}</td>
                          <td className="p-2.5 text-right font-mono text-[10.5px]">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleRestoreFromTrash(item.id)}
                                className="p-1 hover:bg-slate-100 text-blue-600 rounded flex items-center gap-0.5 cursor-pointer"
                              >
                                <RotateCcw className="h-3 w-3" /> Restore
                              </button>
                              <button
                                onClick={() => handlePermanentDelete(item.id)}
                                className="p-1 hover:bg-red-50 text-red-600 rounded flex items-center gap-0.5 cursor-pointer font-bold"
                              >
                                <AlertTriangle className="h-3 w-3 text-red-500" /> PURGE
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        )}

      </main>

    </div>
  );
}
