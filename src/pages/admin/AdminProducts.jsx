import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Search, Plus, Pencil, Trash2 } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ADMIN_NAV, ADMIN_SETTINGS_ITEM } from '../../config/navConfig';

export default function AdminProducts() {
  const { logout } = useAuth();
  const { showToast } = useToast();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = () =>
    api
      .get(`/admin/products?limit=50&page=${page}`)
      .then((res) => {
        setProducts(res.data.products);
        setPages(res.data.pages);
      })
      .catch(() => {});

  useEffect(() => { load(); }, [page]);

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This can't be undone.`)) return;
    setDeletingId(product._id);
    try {
      await api.delete(`/products/${product._id}`);
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
      showToast('Product deleted', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not delete product', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex">
      <DashboardSidebar
        title="Admin"
        subtitle="Products"
        items={ADMIN_NAV}
        footerItems={[ADMIN_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-bold text-xl">All products</h1>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input placeholder="Search products..." className="input pl-9 !w-64" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <Link to="/admin/products/new" className="btn-primary !px-4 !py-2 text-sm flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Add product
            </Link>
          </div>
        </div>

        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Seller</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Price</th>
                <th className="text-left px-4 py-3">Stock</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    {p.images?.[0] && <img src={p.images[0]} alt="" className="w-8 h-8 rounded object-cover" />}
                    {p.name}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{p.seller?.storeName}</td>
                  <td className="px-4 py-3 text-slate-500">{p.category?.name}</td>
                  <td className="px-4 py-3">Rs. {p.price.toLocaleString()}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                    <Link
                      to={`/admin/products/${p._id}/edit`}
                      className="inline-flex items-center gap-1 text-xs text-brand-400 font-medium hover:text-brand-600"
                    >
                      <Pencil className="w-3.5 h-3.5" /> 
                    </Link>
                    <button
                    onClick={() => handleDelete(p)}
                    disabled={deletingId === p._id}
                    className="inline-flex items-center gap-1 text-xs text-red-400 font-medium hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Trash2 className={`w-3.5 h-3.5 ${deletingId === p._id ? 'animate-pulse' : ''}`} />
                  </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No products found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end items-center gap-2 mt-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="btn-outline !px-3 !py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          <span className="text-xs text-slate-500">Page {page} of {pages}</span>
          <button
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
            className="btn-outline !px-3 !py-1 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}