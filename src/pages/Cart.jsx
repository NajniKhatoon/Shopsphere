import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, itemsPrice, shippingPrice, taxPrice, totalAmount } = useCart();

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="font-bold text-xl mb-6">Shopping cart ({items.length})</h1>

        {items.length === 0 ? (
          <div className="card p-10 text-center text-slate-400 text-sm">
            Your cart is empty. <Link to="/products" className="text-brand-600 font-medium">Browse products</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.productId} className="card p-3 flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                    {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{item.name}</p>
                    <p className="text-xs text-slate-400">Sold by: {item.sellerName}</p>
                  </div>
                  <div className="flex items-center border border-slate-300 rounded-lg">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-2.5 py-1 text-slate-500">-</button>
                    <span className="px-2 text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-2.5 py-1 text-slate-500">+</button>
                  </div>
                  <p className="w-24 text-right font-semibold text-sm">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  <button onClick={() => removeFromCart(item.productId)} className="text-slate-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="card p-5 h-fit">
              <h2 className="font-semibold mb-4">Order summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Items ({items.length})</span><span>Rs. {itemsPrice.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span>{shippingPrice === 0 ? 'Free' : `Rs. ${shippingPrice}`}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Tax (13%)</span><span>Rs. {taxPrice.toLocaleString()}</span></div>
                <div className="border-t border-slate-200 pt-2 flex justify-between font-bold"><span>Total</span><span>Rs. {totalAmount.toLocaleString()}</span></div>
              </div>
              <Link to="/checkout" className="btn-primary w-full text-center mt-4 block">Proceed to checkout</Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}