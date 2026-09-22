import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import api from '../api/axios';

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const selectedCategory = category ? categories.find((c) => c._id === category) : null;

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  // Reset to page 1 whenever the filters change.
  useEffect(() => {
    setPage(1);
  }, [keyword, category, sort]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (category) params.set('category', category);
    if (sort) params.set('sort', sort);
    params.set('page', page);
    params.set('limit', 24);
    api
      .get(`/products?${params.toString()}`)
      .then((res) => {
        setProducts(res.data.products);
        setPages(res.data.pages);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [keyword, category, sort, page]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
        <aside className="card p-4 h-fit">
          <h3 className="font-semibold text-sm mb-3">Categories</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <button onClick={() => setParam('category', '')} className={`w-full text-left px-2 py-1.5 rounded-md ${!category ? 'bg-brand-50 text-brand-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}>
                All categories
              </button>
            </li>
            {categories.map((c) => (
              <li key={c._id}>
                <button onClick={() => setParam('category', c._id)} className={`w-full text-left px-2 py-1.5 rounded-md ${category === c._id ? 'bg-brand-50 text-brand-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-400">
                Home / {keyword ? 'Products' : selectedCategory ? selectedCategory.name : 'Products'}
              </p>
              <h1 className="font-bold text-xl">
                {keyword ? `Results for "${keyword}"` : selectedCategory ? selectedCategory.name : 'All products'}
              </h1>
            </div>
            <select value={sort} onChange={(e) => setParam('sort', e.target.value)} className="input !w-auto text-sm">
              <option value="">Sort: Popular</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {loading ? (
            <p className="text-sm text-slate-400">Loading products...</p>
          ) : products.length === 0 ? (
            <div className="card p-10 text-center text-slate-400 text-sm">
              No products found. Try a different search or category.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((p) => <ProductCard key={p._id} product={p} />)}
              </div>

              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="btn-outline !px-3 !py-1.5 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                <span className="text-xs text-slate-500">Page {page} of {pages}</span>
                <button
                  disabled={page >= pages}
                  onClick={() => setPage((p) => p + 1)}
                  className="btn-outline !px-3 !py-1.5 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}