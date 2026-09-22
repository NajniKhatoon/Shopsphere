import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Monitor, Shirt, Sparkles as BeautyIcon, Sofa, BookOpen, Gamepad2,
  Dumbbell, Car, MoreHorizontal, Truck, RefreshCw, ShieldCheck, Headphones,
  Pill, Baby as BabyIcon, ShoppingBasket,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import api from '../api/axios';


const CATEGORY_META = {
  'Electronics': { icon: Monitor, bg: 'bg-slate-100', img: 'https://images.pexels.com/photos/305829/pexels-photo-305829.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Fashion': { icon: Shirt, bg: 'bg-rose-50', img: 'https://images.pexels.com/photos/10228177/pexels-photo-10228177.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Beauty': { icon: BeautyIcon, bg: 'bg-pink-50', img: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Home & Living': { icon: Sofa, bg: 'bg-stone-100', img: 'https://images.pexels.com/photos/5490306/pexels-photo-5490306.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Books': { icon: BookOpen, bg: 'bg-rose-50', img: 'https://images.pexels.com/photos/13436727/pexels-photo-13436727.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Toys & Games': { icon: Gamepad2, bg: 'bg-violet-50', img: 'https://images.pexels.com/photos/159393/gamepad-video-game-controller-game-controller-controller-159393.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Gaming': { icon: Gamepad2, bg: 'bg-indigo-50', img: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Sports': { icon: Dumbbell, bg: 'bg-emerald-50', img: 'https://images.pexels.com/photos/260352/pexels-photo-260352.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Automotive': { icon: Car, bg: 'bg-sky-50', img: 'https://images.pexels.com/photos/9145477/pexels-photo-9145477.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Medicine': { icon: Pill, bg: 'bg-red-50', img: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Baby & Kids': { icon: BabyIcon, bg: 'bg-yellow-50', img: 'https://images.pexels.com/photos/3933250/pexels-photo-3933250.jpeg?auto=compress&cs=tinysrgb&w=400' },
  'Grocery': { icon: ShoppingBasket, bg: 'bg-lime-50', img: 'https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg?auto=compress&cs=tinysrgb&w=400' },
};
const DEFAULT_META = { icon: MoreHorizontal, bg: 'bg-slate-100', img: null };

const FEATURES = [
  { icon: Truck, title: 'Free Shipping', subtitle: 'On orders over Rs. 1000' },
  { icon: RefreshCw, title: 'Easy Returns', subtitle: '7 days return policy' },
  { icon: ShieldCheck, title: 'Secure Payment', subtitle: '100% secure payment' },
  { icon: Headphones, title: '24/7 Support', subtitle: 'Dedicated support' },
];


export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [showAllCategories, setShowAllCategories] = useState(false);

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
    api.get('/products?limit=8&sort=popular').then((res) => setProducts(res.data.products)).catch(() => {});
  }, []);

  return (
    <div>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
          <aside className="card p-5 h-fit">
            <h2 className="font-display font-bold text-slate-900 mb-4">Categories</h2>
            <ul className="space-y-1">
              {(showAllCategories ? categories : categories.slice(0, 8)).map((c) => {
                const Icon = (CATEGORY_META[c.name] || DEFAULT_META).icon;

                return (
                  <li key={c._id}>
                    <Link
                      to={`/products?category=${c._id}`}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-slate-400" />
                      {c.name}
                    </Link>
                  </li>
                );
              })}

              {categories.length > 8 && (
                <li>
                  <button
                    onClick={() => setShowAllCategories(!showAllCategories)}
                    className="w-full flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4 text-slate-400" />
                    {showAllCategories ? 'Show Less' : 'More'}
                  </button>
                </li>
              )}
            </ul>
          </aside>

       
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-violet-50 to-brand-100">
            <div className="absolute top-6 left-6 grid grid-cols-3 gap-1.5 opacity-40">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-brand-400" />
              ))}
            </div>
            <svg className="absolute bottom-6 left-6 w-16 h-6 text-brand-300 opacity-60" viewBox="0 0 60 20" fill="none">
              <path d="M2 10c4-8 8 8 12 0s8-8 12 0 8 8 12 0 8-8 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <div className="relative grid md:grid-cols-2 items-center gap-6 px-8 py-12 md:py-16">
              <div className="animate-fade-in-up">
                <h1 className="font-display font-extrabold text-4xl md:text-5xl leading-[1.05] text-slate-900">
                  SHOP FROM
                  <br />
                  <span className="text-brand-600">MULTIPLE SELLERS</span>
                </h1>
                <p className="text-slate-600 mt-4 max-w-sm">
                  Discover amazing products from trusted sellers around you.
                </p>
                <Link to="/products" className="btn-primary mt-7">
                  Shop Now
                </Link>
              </div>

              <div className="hidden md:flex justify-end animate-scale-in">
                <img
                  src="https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Woman shopping with bags"
                  className="w-full max-w-sm h-80 object-cover rounded-2xl"
                />
              </div>
            </div>
          </section>
        </div>


        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {FEATURES.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="card p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="text-xs text-slate-500">{subtitle}</p>
              </div>
            </div>
          ))}
        </section>

        
        <section className="py-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-heading">Featured Categories</h2>
            <Link to="/products" className="text-sm text-brand-600 font-medium link-underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((c, i) => {
              const meta = CATEGORY_META[c.name] || DEFAULT_META;
              const Icon = meta.icon;
              return (
                <Link
                  key={c._id}
                  to={`/products?category=${c._id}`}
                  className="card card-hover overflow-hidden animate-fade-in-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className={`aspect-square ${meta.bg} overflow-hidden flex items-center justify-center`}>
                    {meta.img ? (
                      <img src={meta.img} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      <Icon className="w-10 h-10 text-slate-400" />
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.productCount ? `${c.productCount}+ Products` : 'Shop now'}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>


        <section className="pb-20">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-heading">Featured products</h2>
            <Link to="/products" className="text-sm text-brand-600 font-medium link-underline">View all</Link>
          </div>
          {products.length === 0 ? (
            <div className="card p-10 text-center text-sm text-slate-400 animate-fade-in">
              No products yet — once sellers add products, they'll show up here.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p, i) => (
                <ProductCard key={p._id} product={p} style={{ animationDelay: `${i * 60}ms` }} />
              ))}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}