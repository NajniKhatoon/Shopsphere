import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Store, Sparkles, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const { user } = useAuth();
  const { items } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const cartCount = items.reduce((n, i) => n + i.quantity, 0);
  const wishlistCount = wishlistItems.length;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    navigate(q ? `/products?keyword=${encodeURIComponent(q)}` : '/products');
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-[var(--shadow-soft)] border-b border-slate-200/70'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0 group">
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-fuchsia-500 flex items-center justify-center text-white font-bold shadow-[var(--shadow-brand)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            S
            <Sparkles className="w-3 h-3 absolute -top-1.5 -right-1.5 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="font-display font-extrabold text-lg tracking-tight">ShopSphere</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
          <div className="relative w-full group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 transition-colors group-focus-within:text-brand-500" />
            <input name="q" placeholder="Search products, brands and more..." className="input pl-9" />
          </div>
        </form>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/products" className="link-underline hover:text-brand-600">Categories</Link>
          <Link to="/products?sort=price_asc" className="link-underline hover:text-brand-600">Deals</Link>
          {(!user || user.role === 'customer') && (
            <Link to="/become-seller" className="link-underline hover:text-brand-600">Become a Seller</Link>
          )}
        </nav>

        <div className="flex items-center gap-4 ml-auto">
          {(!user || user.role === 'customer') && (
            <Link to="/wishlist" className="relative text-slate-500 hover:text-brand-600 transition-colors hover:-translate-y-0.5 duration-200">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center animate-scale-in">
                  {wishlistCount}
                </span>
              )}
            </Link>
          )}
          {(!user || user.role === 'customer') && (
            <Link to="/cart" className="relative text-slate-500 hover:text-brand-600 transition-colors hover:-translate-y-0.5 duration-200">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center animate-scale-in">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {user && user.role === 'customer' && (
            <Link to="/messages" className="relative text-slate-500 hover:text-brand-600 transition-colors hover:-translate-y-0.5 duration-200" aria-label="Messages">
              <MessageCircle className="w-5 h-5" />
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              {user.role === 'seller' && (
                <Link to="/seller" className="btn-outline !px-3 !py-1.5 text-sm flex items-center gap-1.5">
                  <Store className="w-4 h-4" /> Dashboard
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin" className="btn-outline !px-3 !py-1.5 text-sm">Admin</Link>
              )}
              <Link
                to="/profile"
                className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 flex items-center justify-center font-semibold text-xs hover:ring-2 hover:ring-brand-200 transition-all duration-200"
                aria-label="My profile"
              >
                {(user.name || user.email || 'U').slice(0, 1).toUpperCase()}
              </Link>
            </div>
          ) : (
            <>
              <Link to="/profile" className="text-slate-500 hover:text-brand-600 transition-colors">
                <User className="w-5 h-5" />
              </Link>
              <Link to="/login" className="btn-primary !px-4 !py-2 text-sm">Sign in</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
