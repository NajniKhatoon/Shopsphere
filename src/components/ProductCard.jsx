import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Check, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, style }) {
  const { addToCart, setBuyNowItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const wishlisted = isWishlisted(product._id);
  const [added, setAdded] = useState(false);
  const price = product.discountPrice > 0 ? product.discountPrice : product.price;
  const discountPct = product.discountPrice > 0
    ? Math.round(100 - (product.discountPrice / product.price) * 100)
    : 0;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleBuyNow = () => {
    setBuyNowItem(product, 1);
    navigate('/checkout');
  };

  return (
    <div className="card card-hover overflow-hidden group animate-fade-in-up" style={style}>
      <Link to={`/products/${product._id}`} className="relative block aspect-square bg-slate-100 overflow-hidden">
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm">No image</div>
        )}
        {discountPct > 0 && (
          <span className="badge-danger absolute top-2 left-2 shadow-sm">-{discountPct}%</span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center transition-transform duration-200 hover:scale-110"
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-3.5 h-3.5 transition-all duration-200 ${wishlisted ? 'fill-rose-500 text-rose-500 scale-110' : 'text-slate-500'}`} />
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
      <div className="p-3">
        <Link to={`/products/${product._id}`} className="font-medium text-sm text-slate-800 line-clamp-1 hover:text-brand-600 transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs text-slate-500">{product.ratingsAverage?.toFixed(1) || '0.0'}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-bold text-slate-900">Rs. {price?.toLocaleString()}</span>
          {product.discountPrice > 0 && (
            <span className="text-xs text-slate-400 line-through">Rs. {product.price?.toLocaleString()}</span>
          )}
        </div>
        <p className="text-[11px] text-slate-400 mt-1">Sold by: {product.seller?.storeName || 'ShopSphere'}</p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={handleAdd}
            className={`btn-outline flex-1 !px-2 !py-1.5 text-xs flex items-center justify-center gap-1.5 transition-colors duration-200 ${added ? '!border-emerald-500 !text-emerald-600' : ''}`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
          <button
            onClick={handleBuyNow}
            className="btn-primary flex-1 !px-2 !py-1.5 text-xs flex items-center justify-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" /> Buy now
          </button>
        </div>
      </div>
    </div>
  );
}
