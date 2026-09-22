import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

const STAGES = ['placed', 'confirmed', 'shipped', 'out_for_delivery', 'delivered'];
const STAGE_LABELS = { placed: 'Placed', confirmed: 'Confirmed', shipped: 'Shipped', out_for_delivery: 'Out for delivery', delivered: 'Delivered' };

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then((res) => setOrder(res.data)).catch(() => {});
  }, [id]);

  if (!order) {
    return (
      <div>
        <Navbar />
        <p className="max-w-4xl mx-auto px-4 py-10 text-sm text-slate-400">Loading order...</p>
      </div>
    );
  }

  const currentIndex = STAGES.indexOf(order.orderStatus);

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-bold text-xl">Order #{order._id.slice(-8).toUpperCase()}</h1>
        <p className="text-xs text-slate-400 mb-6">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>

        <div className="card p-6 mb-6">
          <div className="flex items-center justify-between">
            {STAGES.map((stage, idx) => (
              <div key={stage} className="flex-1 flex flex-col items-center relative">
                {idx > 0 && (
                  <div className={`absolute top-3 right-1/2 w-full h-0.5 ${idx <= currentIndex ? 'bg-brand-600' : 'bg-slate-200'}`} />
                )}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold z-10 ${idx <= currentIndex ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                  {idx + 1}
                </div>
                <p className="text-[11px] text-slate-500 mt-2 text-center">{STAGE_LABELS[stage]}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-4">
            <h2 className="font-semibold text-sm mb-3">Order items</h2>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-slate-400">Qty {item.quantity}</p>
                  </div>
                  <p className="font-medium">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-4">
            <h2 className="font-semibold text-sm mb-3">Delivery address</h2>
            <p className="text-sm text-slate-600">{order.shippingAddress?.fullName}</p>
            <p className="text-sm text-slate-500">{order.shippingAddress?.street}, {order.shippingAddress?.city}</p>
            <p className="text-sm text-slate-500">{order.shippingAddress?.district}, {order.shippingAddress?.country}</p>
            <p className="text-sm text-slate-500 mt-1">{order.shippingAddress?.phone}</p>
            <h2 className="font-semibold text-sm mt-4 mb-1">Payment method</h2>
            <p className="text-sm text-slate-500 uppercase">{order.paymentMethod}</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}