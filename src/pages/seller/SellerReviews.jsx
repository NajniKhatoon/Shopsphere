import { useEffect, useState } from 'react';
import { LogOut, Star } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
      ))}
    </div>
  );
}

export default function SellerReviews() {
  const { logout } = useAuth();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api.get('/reviews/seller/mine').then((res) => setReviews(res.data)).catch(() => {});
  }, []);

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '—';

  return (
    <div className="flex">
      <DashboardSidebar
        title="Seller"
        subtitle="Reviews"
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-bold text-xl">Reviews</h1>
          <div className="card px-4 py-2 flex items-center gap-2">
            <Stars rating={Math.round(avgRating)} />
            <span className="text-sm font-semibold">{avgRating}</span>
            <span className="text-xs text-slate-500">({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r._id} className="card p-4 flex gap-4">
              {r.productImage && <img src={r.productImage} alt="" className="w-14 h-14 rounded-lg object-cover shrink-0" />}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">{r.productName || r.product?.name || '—'}</p>
                  <Stars rating={r.rating} />
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{r.user?.name}</p>
                <p className="text-sm text-slate-600 mt-2">{r.comment}</p>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="card p-8 text-center text-slate-400 text-sm">No reviews on your products yet.</div>
          )}
        </div>
      </main>
    </div>
  );
}
