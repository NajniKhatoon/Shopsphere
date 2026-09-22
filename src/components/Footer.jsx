import { Link } from 'react-router-dom';
import { Sparkles, Globe, MessageCircle, Share2, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 mt-auto">
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-fuchsia-500 flex items-center justify-center text-white font-bold shadow-[var(--shadow-brand)]">
                S
                <Sparkles className="w-3 h-3 absolute -top-1.5 -right-1.5 text-amber-300" />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">ShopSphere</span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs">
              Shop from thousands of trusted sellers across Nepal — one marketplace, endless finds.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <Link to="/" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 hover:-translate-y-0.5 transition-all duration-200" aria-label="ShopSphere home">
                <Globe className="w-4 h-4" />
              </Link>
              <Link to="/help" className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 hover:-translate-y-0.5 transition-all duration-200" aria-label="Help center">
                <MessageCircle className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: 'ShopSphere', url: window.location.origin }).catch(() => {});
                  } else {
                    navigator.clipboard?.writeText(window.location.origin);
                  }
                }}
                className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Share ShopSphere"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <a
                href="mailto:support@shopsphere.com"
                className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-600 hover:-translate-y-0.5 transition-all duration-200"
                aria-label="Email support"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-3">Shop</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/products" className="hover:text-white transition-colors">All products</Link></li>
              <li><Link to="/products?sort=price_asc" className="hover:text-white transition-colors">Deals</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Cart</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-3">Account</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/profile" className="hover:text-white transition-colors">My profile</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">My orders</Link></li>
              <li><Link to="/become-seller" className="hover:text-white transition-colors">Become a seller</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Sign in</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-3">Company</p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link to="/help" className="hover:text-white transition-colors">Help center</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of service</Link></li>
            </ul>
          </div>
        </div>

        <div className="divider-fade opacity-10 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ShopSphere. All rights reserved.</p>
          <p>Made with care in Nepal 🇳🇵</p>
        </div>
      </div>
    </footer>
  );
}
