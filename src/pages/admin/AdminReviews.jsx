import { useEffect, useState } from 'react';
import { LogOut, Star, Trash2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
      ))}
    </div>
  );
}

// The backend can shape a review a couple of different ways depending on
// how it's populated (flat productName/sellerName vs. nested product/seller
// objects) — read whichever is actually present instead of assuming one.
function getProductName(r) {
  return r.productName || r.product?.name || r.productId?.name || '—';
}
function getSellerName(r) {
  return r.sellerName || r.product?.seller?.storeName || r.seller?.storeName || r.productId?.seller?.storeName || '—';
}

export default function AdminReviews() {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState([]);
  const [deletingId, setDeletingId] = useState(null);

  const load = () => api.get('/reviews').then((res) => setReviews(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleDelete = async (review) => {
    if (!window.confirm('Delete this review? This can\'t be undone.')) return;
    setDeletingId(review._id);
    try {
      await api.delete(`/reviews/${review._id}`);
      setReviews((prev) => prev.filter((r) => r._id !== review._id));
      showToast('Review deleted', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not delete review', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Reviews"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <h1 className="font-bold text-xl mb-6">Reviews</h1>

        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Seller</th>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Rating</th>
                <th className="text-left px-4 py-3">Comment</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{getProductName(r)}</td>
                  <td className="px-4 py-3 text-slate-500">{getSellerName(r)}</td>
                  <td className="px-4 py-3 text-slate-500">{r.user?.name}</td>
                  <td className="px-4 py-3"><Stars rating={r.rating} /></td>
                  <td className="px-4 py-3 text-slate-600 max-w-xs truncate">{r.comment}</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(r)}
                      disabled={deletingId === r._id}
                      className="inline-flex items-center gap-1 text-xs text-red-500 font-medium hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> {deletingId === r._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
              {reviews.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No reviews yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
