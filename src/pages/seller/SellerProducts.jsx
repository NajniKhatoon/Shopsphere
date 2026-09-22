import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, LogOut } from 'lucide-react';
import DashboardSidebar from '../../components/DashboardSidebar';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { SELLER_NAV, SELLER_SETTINGS_ITEM } from '../../config/navConfig';

export default function SellerProducts() {
  const { logout } = useAuth();
  const [products, setProducts] = useState([]);

  const load = () => api.get('/products/seller/mine').then((res) => setProducts(res.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <div className="flex">
      <DashboardSidebar
        title="Seller"
        subtitle="Products"
        items={SELLER_NAV}
        footerItems={[SELLER_SETTINGS_ITEM, { label: 'Logout', icon: LogOut, onClick: logout }]}
      />
      <main className="flex-1 p-6 bg-slate-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-bold text-xl">My products</h1>
          <Link to="/seller/products/new" className="btn-primary flex items-center gap-1.5 text-sm"><Plus className="w-4 h-4" /> Add new product</Link>
        </div>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Price</th>
                <th className="text-left px-4 py-3">Stock</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3 text-slate-500">{p.category?.name}</td>
                  <td className="px-4 py-3">Rs. {p.price.toLocaleString()}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link to={`/seller/products/${p._id}/edit`} className="text-brand-400 hover:text-brand-600 mr-2 inline-block"><Pencil className="w-4 h-4 inline" /></Link>
                    <button onClick={() => handleDelete(p._id)} className="text-red-400 hover:text-red-500"><Trash2 className="w-4 h-4 inline" /></button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No products yet. Add your first product to get started.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
