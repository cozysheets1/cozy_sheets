import { useState, useEffect } from 'react';
import { Download, Monitor, Smartphone, Check, X } from 'lucide-react';

export default function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showiOSBanner, setShowiOSBanner] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Check if iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isIOS && isSafari && !window.matchMedia('(display-mode: standalone)').matches) {
      setShowiOSBanner(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setIsInstallable(false);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return null; // Don't show if already running as PWA
  }

  return (
    <div id="pwa-installer-container" className="bg-blue-50 border-b border-blue-100 py-1.5 px-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-blue-900">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <p className="font-medium">
            <strong>Cozy Sheets PWA:</strong> Install for seamless offline database browsing & fast launch.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isInstallable && (
            <button
              id="btn-pwa-install-trigger"
              onClick={handleInstallClick}
              className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-medium px-2.5 py-1 rounded shadow-xs transition-colors cursor-pointer"
            >
              <Download className="h-3 w-3" />
              Install App
            </button>
          )}

          {showiOSBanner && (
            <div className="flex items-center gap-1 text-blue-800 bg-white/80 px-2 py-0.5 rounded border border-blue-100">
              <Smartphone className="h-3 w-3" />
              <span>iOS: Tap <span className="font-bold">Share</span> then <span className="font-bold">"Add to Home Screen"</span></span>
            </div>
          )}

          <div className="text-[10px] text-blue-600 bg-blue-100/50 px-1.5 py-0.5 rounded font-mono flex items-center gap-1">
            <Monitor className="h-2.5 w-2.5" /> Offline Sync Active
          </div>
        </div>
      </div>
    </div>
  );
}
