import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, ArrowRight, Laptop, ExternalLink, Shield, Check } from 'lucide-react';
import { SiteSettings, Product, CurrencyCode, CURRENCY_CONFIG, formatCurrency } from '../types.ts';

interface NavbarProps {
  settings: SiteSettings;
  currentTab: string;
  setTab: (tab: string) => void;
  setSelectedProductId: (id: string | null) => void;
  setSelectedCategorySlug: (slug: string | null) => void;
  setSelectedBlogSlug: (slug: string | null) => void;
  cart: Product[];
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  isLoggedIn: boolean;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
}

export default function Navbar({
  settings,
  currentTab,
  setTab,
  setSelectedProductId,
  setSelectedCategorySlug,
  setSelectedBlogSlug,
  cart,
  removeFromCart,
  clearCart,
  onSearch,
  searchQuery,
  isLoggedIn,
  currency,
  setCurrency
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
    setTab('products');
  };

  const handleNavClick = (tab: string) => {
    setTab(tab);
    setSelectedProductId(null);
    setSelectedCategorySlug(null);
    setSelectedBlogSlug(null);
    setIsOpen(false);
  };

  const handleCheckout = () => {
    setShowCheckoutSuccess(true);
    setTimeout(() => {
      setShowCheckoutSuccess(false);
      clearCart();
      setIsCartOpen(false);
    }, 4000);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12.5 items-center justify-between gap-4">
          
          {/* Logo & Site Name */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 text-left group cursor-pointer"
            >
              <img
                src={settings.logo}
                alt="Logo"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-md object-cover border border-gray-100 group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=80&h=80&q=80";
                }}
              />
              <span className="font-display text-sm font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                {settings.siteName}
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-600">
              <button
                onClick={() => handleNavClick('home')}
                className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${currentTab === 'home' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 hover:text-slate-900'}`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('products')}
                className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${currentTab === 'products' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 hover:text-slate-900'}`}
              >
                Products
              </button>
              <button
                onClick={() => handleNavClick('blog')}
                className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${currentTab === 'blog' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 hover:text-slate-900'}`}
              >
                Articles
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${currentTab === 'about' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 hover:text-slate-900'}`}
              >
                About
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className={`py-1.5 px-2.5 rounded transition-colors cursor-pointer ${currentTab === 'contact' ? 'bg-slate-100 text-slate-900 font-semibold' : 'hover:bg-slate-50 hover:text-slate-900'}`}
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Search, Cart & Admin Actions */}
          <div className="flex items-center gap-3 flex-1 md:flex-initial justify-end">
            
            {/* Global Compact Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:block w-48 lg:w-60">
              <input
                type="text"
                placeholder="Search systems, spreadsheets..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full rounded border border-gray-200 bg-gray-50 py-1.5 pl-7 pr-3 text-[11px] outline-none transition-all focus:border-blue-500 focus:bg-white"
              />
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            </form>

            {/* Currency Selector Dropdown */}
            <div className="relative flex items-center">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-slate-50 border border-gray-150 text-slate-700 hover:border-gray-300 rounded px-1.5 py-1 text-[10px] font-mono font-bold outline-none cursor-pointer focus:border-blue-500 transition-colors"
                title="Select Currency"
              >
                {Object.keys(CURRENCY_CONFIG).map((code) => (
                  <option key={code} value={code} className="font-mono text-xs text-slate-800">
                    {CURRENCY_CONFIG[code as CurrencyCode].symbol} {code}
                  </option>
                ))}
              </select>
            </div>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 text-slate-600 hover:bg-slate-50 rounded-full transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {cart.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white font-mono">
                  {cart.length}
                </span>
              )}
            </button>

            {/* Admin indicator button */}
            {isLoggedIn && (
              <button
                onClick={() => handleNavClick('admin')}
                className="hidden md:flex items-center gap-1 text-[10px] bg-slate-900 text-amber-400 px-2.5 py-1 rounded font-mono border border-slate-800"
              >
                <Shield className="h-3 w-3" />
                ADMIN PANEL
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-slate-600 hover:bg-slate-50 rounded md:hidden cursor-pointer"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              placeholder="Search Cozy Sheets..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full rounded border border-gray-200 bg-gray-50 py-2 pl-8 pr-3 text-xs outline-none focus:border-blue-500"
            />
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </form>

          <div className="flex flex-col gap-1 text-xs font-medium text-slate-600">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left py-2 px-3 rounded ${currentTab === 'home' ? 'bg-slate-100 text-slate-900 font-semibold' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('products')}
              className={`w-full text-left py-2 px-3 rounded ${currentTab === 'products' ? 'bg-slate-100 text-slate-900 font-semibold' : ''}`}
            >
              Products
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`w-full text-left py-2 px-3 rounded ${currentTab === 'blog' ? 'bg-slate-100 text-slate-900 font-semibold' : ''}`}
            >
              Articles
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`w-full text-left py-2 px-3 rounded ${currentTab === 'about' ? 'bg-slate-100 text-slate-900 font-semibold' : ''}`}
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`w-full text-left py-2 px-3 rounded ${currentTab === 'contact' ? 'bg-slate-100 text-slate-900 font-semibold' : ''}`}
            >
              Contact
            </button>
            
            {isLoggedIn && (
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full text-left py-2 px-3 rounded bg-slate-900 text-amber-400 font-mono mt-2"
              >
                🛡️ Admin Panel
              </button>
            )}
          </div>
        </div>
      )}

      {/* Shopping Cart Drawer Sidepanel */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          />

          <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
            <div className="w-screen max-w-sm bg-white shadow-xl flex flex-col">
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <ShoppingBag className="h-4.5 w-4.5 text-blue-600" />
                  Your Shopping Bag
                </h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Cart Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {showCheckoutSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-emerald-50 rounded-lg">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                      <Check className="h-6 w-6" />
                    </span>
                    <h4 className="font-display font-bold text-sm text-emerald-900">Purchase Confirmed!</h4>
                    <p className="text-[11px] text-emerald-700 mt-1 max-w-xs">
                      Thank you for choosing {settings.siteName}! Your license keys and setup credentials have been transmitted to your email.
                    </p>
                    <div className="mt-4 border border-emerald-100 rounded-md bg-white p-2.5 text-left text-[10px] text-emerald-800 font-mono space-y-1 w-full">
                      <div className="flex justify-between">
                        <span>Invoice:</span>
                        <span className="font-bold">#CS-{Math.floor(Math.random() * 8999) + 1000}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-emerald-600 font-bold">COMPLETED</span>
                      </div>
                    </div>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                    <ShoppingBag className="h-10 w-10 text-slate-200 mb-2" />
                    <p className="text-xs font-medium">Your shopping bag is empty.</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Explore our PWA catalog to add spreadsheets or POS systems!</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-2.5 p-2 bg-gray-50 rounded-lg border border-gray-100">
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded object-cover border border-gray-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-medium text-xs text-slate-900 truncate leading-tight">
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-slate-500 font-mono">v{item.version}</span>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-xs font-mono font-bold text-slate-900">
                            {formatCurrency(item.price, currency)}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-[10px] font-mono text-red-500 hover:text-red-700 font-medium cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout */}
              {cart.length > 0 && !showCheckoutSuccess && (
                <div className="border-t border-gray-100 p-4 bg-slate-50 space-y-3">
                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-slate-500">
                      <span>Subtotal:</span>
                      <span>{formatCurrency(cartTotal, currency)}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Gateway fee:</span>
                      <span className="text-emerald-600">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-gray-200 pt-1.5">
                      <span>Grand Total:</span>
                      <span>{formatCurrency(cartTotal, currency)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded text-xs transition-colors cursor-pointer shadow-xs"
                  >
                    Secure Checkout via Stripe
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <p className="text-[9px] text-center text-slate-400">
                    Instant digital delivery. Files & instructions sent to your checkout email.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
