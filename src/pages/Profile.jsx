import { Link } from 'react-router-dom';
import { User, Mail, ShieldCheck, LogOut, Package, Heart, Store, LayoutDashboard, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

const ROLE_LABEL = { customer: 'Customer', seller: 'Seller', admin: 'Administrator' };

export default function Profile() {
  const { user, logout } = useAuth();
  const { items: wishlistItems } = useWishlist();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 max-w-md mx-auto px-4 py-20 text-center animate-fade-in-up">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
            <User className="w-7 h-7 text-brand-500" />
          </div>
          <h1 className="font-display font-bold text-xl text-slate-900">You're not signed in</h1>
          <p className="text-sm text-slate-500 mt-2">
            Sign in to see your profile details, orders, and manage your account.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Link to="/login" className="btn-primary">Sign in</Link>
            <Link to="/register" className="btn-outline">Create account</Link>
          </div>
          <p className="text-xs text-slate-400 mt-8">
            Just browsing? <Link to="/" className="text-brand-600 font-medium">Continue to the store</Link>
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  const initials = (user.name || user.email || 'U').slice(0, 1).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-3xl mx-auto px-4 py-10 w-full">
        <div className="card p-6 md:p-8 animate-fade-in-up relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-brand-100 blur-3xl" />
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-fuchsia-500 flex items-center justify-center text-white text-2xl font-display font-bold shadow-[var(--shadow-brand)] shrink-0">
              {initials}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display font-bold text-xl text-slate-900">{user.name || 'ShopSphere User'}</h1>
                <span className="badge-brand">{ROLE_LABEL[user.role] || user.role}</span>
              </div>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> {user.email}
              </p>
            </div>
            <button onClick={logout} className="btn-outline !text-rose-600 !border-rose-200 hover:!bg-rose-50 self-start sm:self-center">
              <LogOut className="w-4 h-4" /> Log out
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="card card-hover p-5 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '80ms' }}>
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Account status</p>
              <p className="font-semibold text-slate-900 text-sm">Active</p>
            </div>
          </div>
          <div className="card card-hover p-5 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '140ms' }}>
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Wishlist items</p>
              <p className="font-semibold text-slate-900 text-sm">{wishlistItems.length}</p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="section-heading mb-3">Quick links</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {user.role === 'customer' && (
              <ProfileLink to="/orders" icon={Package} label="My orders" hint="Track and review past purchases" />
            )}
            <ProfileLink to="/wishlist" icon={Heart} label="My wishlist" hint={`${wishlistItems.length} saved item${wishlistItems.length === 1 ? '' : 's'}`} />
            {user.role === 'seller' && (
              <ProfileLink to="/seller" icon={Store} label="Seller dashboard" hint="Manage your store & products" />
            )}
            {user.role === 'admin' && (
              <ProfileLink to="/admin" icon={LayoutDashboard} label="Admin dashboard" hint="Platform overview & controls" />
            )}
            {user.role === 'customer' && (
              <ProfileLink to="/become-seller" icon={Store} label="Become a seller" hint="Start selling on ShopSphere" />
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function ProfileLink({ to, icon: Icon, label, hint }) {
  return (
    <Link to={to} className="card card-hover p-4 flex items-center gap-4 group">
      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-slate-800">{label}</p>
        <p className="text-xs text-slate-500 truncate">{hint}</p>
      </div>
      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
    </Link>
  );
}
