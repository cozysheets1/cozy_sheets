import { SiteSettings } from '../types.ts';
import { Mail, Phone, Facebook, MessageSquare, Twitter, Github, Shield, Layers, HelpCircle, Download } from 'lucide-react';

interface FooterProps {
  settings: SiteSettings;
  setTab: (tab: string) => void;
  isLoggedIn: boolean;
}

export default function Footer({ settings, setTab, isLoggedIn }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 text-xs py-10 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand & Description */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2">
            <img
              src={settings.logo}
              alt="Logo"
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded bg-white object-cover border border-slate-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=80&h=80&q=80";
              }}
            />
            <span className="font-display font-bold text-sm text-white tracking-tight">
              {settings.siteName}
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
            {settings.aboutText.slice(0, 160)}...
          </p>
          <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 bg-emerald-950/40 py-1 px-2.5 rounded border border-emerald-800/30 w-fit">
            <Layers className="h-3.5 w-3.5 animate-pulse" /> Android & iOS PWA Compliant
          </div>
        </div>

        {/* Categories / Quick Links */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-slate-200 text-xs tracking-wider uppercase">Marketplace</h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => setTab('products')} className="hover:text-white transition-colors cursor-pointer text-left">
                All Digital Products
              </button>
            </li>
            <li>
              <button onClick={() => setTab('blog')} className="hover:text-white transition-colors cursor-pointer text-left">
                Blog & Systems Guide
              </button>
            </li>
            <li>
              <button onClick={() => setTab('about')} className="hover:text-white transition-colors cursor-pointer text-left">
                About the Developer
              </button>
            </li>
            <li>
              <button onClick={() => setTab('contact')} className="hover:text-white transition-colors cursor-pointer text-left">
                Custom Integrations
              </button>
            </li>
          </ul>
        </div>

        {/* Contact and Messenger */}
        <div className="space-y-3">
          <h4 className="font-display font-semibold text-slate-200 text-xs tracking-wider uppercase">Support Desk</h4>
          <ul className="space-y-2 text-[11px] font-sans">
            {settings.contactDetails.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                <a href={`mailto:${settings.contactDetails.email}`} className="hover:text-white transition-colors">
                  {settings.contactDetails.email}
                </a>
              </li>
            )}
            {settings.contactDetails.phone && (
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-slate-500" />
                <span className="font-mono">{settings.contactDetails.phone}</span>
              </li>
            )}
            {settings.contactDetails.facebook && (
              <li className="flex items-center gap-2">
                <Facebook className="h-3.5 w-3.5 text-slate-500" />
                <a href={settings.contactDetails.facebook} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Official Facebook Page
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Guarantee & Portal */}
        <div className="space-y-3.5">
          <h4 className="font-display font-semibold text-slate-200 text-xs tracking-wider uppercase">Our Guarantee</h4>
          <div className="space-y-2 text-[11px] bg-slate-800/40 p-2.5 rounded border border-slate-800">
            <p className="leading-relaxed text-slate-400">
              Each water station system, POS tool, and ledger dashboard carries a verified setup guide. Instant file access guaranteed immediately following Stripe settlement.
            </p>
          </div>
          
          {/* Hidden Admin access trigger */}
          <button
            onClick={() => setTab('admin')}
            className={`flex items-center gap-1.5 py-1 px-2 rounded text-[10px] font-mono border transition-colors cursor-pointer ${
              isLoggedIn 
              ? 'bg-amber-900/20 border-amber-800 text-amber-400 hover:bg-amber-900/30' 
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Shield className="h-3 w-3" />
            {isLoggedIn ? 'Manage Platform Workspace' : 'Administrator Portal'}
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800 mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500">
        <p className="text-center sm:text-left">{settings.footerText}</p>
        <div className="flex items-center gap-3">
          <span className="font-mono">PWA v2.4.0 (Offline Stable)</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Download className="h-3 w-3 text-slate-600" /> Gumroad Engine v3</span>
        </div>
      </div>
    </footer>
  );
}
