import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';

export default function Wishlist() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="flex items-center justify-between mb-6 animate-fade-in-down">
          <div>
            <h1 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" /> My wishlist
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {items.length === 0 ? 'Nothing saved yet' : `${items.length} item${items.length === 1 ? '' : 's'} saved`}
            </p>
          </div>
          {items.length > 0 && (
            <button onClick={clearWishlist} className="btn-ghost text-sm text-slate-500">
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="card p-14 text-center animate-fade-in-up">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7 text-rose-400" />
            </div>
            <h2 className="font-semibold text-slate-800">Your wishlist is empty</h2>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              Tap the heart icon on any product to save it here for later.
            </p>
            <Link to="/products" className="btn-primary inline-flex mt-6">
              <ShoppingBag className="w-4 h-4" /> Browse products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((p, i) => (
              <ProductCard key={p._id} product={p} style={{ animationDelay: `${i * 60}ms` }} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
