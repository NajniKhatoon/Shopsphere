import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then((res) => setOrder(res.data)).catch(() => {});
  }, [id]);

  return (
    <div>
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
        <h1 className="font-bold text-xl mt-4">Order placed successfully!</h1>
        <p className="text-sm text-slate-500 mt-1">Thank you for shopping with us. We've sent the order details to your email.</p>
        <p className="text-sm font-medium mt-3">Order ID: #{id?.slice(-8).toUpperCase()}</p>
        {order && <p className="text-sm text-slate-500 mt-1">Total: Rs. {order.totalAmount?.toLocaleString()}</p>}
        <div className="flex items-center justify-center gap-3 mt-6">
          <Link to="/orders" className="btn-primary">View orders</Link>
          <Link to="/products" className="btn-outline">Continue shopping</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}