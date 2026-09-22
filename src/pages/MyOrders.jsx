import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/mine').then((res) => setOrders(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-bold text-xl mb-6">My orders</h1>
        {orders.length === 0 ? (
          <div className="card p-10 text-center text-slate-400 text-sm">You haven't placed any orders yet.</div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order._id} className="card p-4">
                <Link to={`/orders/${order._id}`} className="flex items-center justify-between hover:opacity-80">
                  <div>
                    <p className="font-medium text-sm">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-slate-400">{order.items.length} item(s) · {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">Rs. {order.totalAmount.toLocaleString()}</p>
                    <span className="text-xs capitalize text-brand-600">{order.orderStatus.replace(/_/g, ' ')}</span>
                  </div>
                </Link>

                {order.orderStatus === 'delivered' && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                    {order.items.map((item) => (
                      <div key={item._id} className="flex items-center justify-between">
                        <p className="text-xs text-slate-500 truncate">{item.name}</p>
                        <Link
                          to={`/products/${item.product}#write-review`}
                          className="inline-flex items-center gap-1 text-xs text-brand-600 font-medium hover:text-brand-700 shrink-0"
                        >
                          <Star className="w-3.5 h-3.5" /> Write a review
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}