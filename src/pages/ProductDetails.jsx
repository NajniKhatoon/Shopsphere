import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RefreshCw, Zap, Heart, MessageCircle, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const { addToCart, setBuyNowItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatDraft, setChatDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data)).catch(() => {});
    api.get(`/products/${id}/reviews`).then((res) => setReviews(res.data)).catch(() => {});
  }, [id]);

  useEffect(() => {
    if (window.location.hash === '#write-review' && product) {
      document.getElementById('write-review')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [product]);

  if (!product) {
    return (
      <div>
        <Navbar />
        <p className="max-w-7xl mx-auto px-4 py-10 text-sm text-slate-400">Loading product...</p>
      </div>
    );
  }

  const price = product.discountPrice > 0 ? product.discountPrice : product.price;

  const handleBuyNow = () => {
    setBuyNowItem(product, qty);
    navigate('/checkout');
  };

  const handleStartChat = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setChatOpen(true);
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatDraft.trim()) return;
    setSending(true);
    try {
      await api.post('/conversations', { sellerId: product.seller?._id, text: chatDraft.trim() });
      showToast('Message sent to the seller', 'success');
      setChatOpen(false);
      setChatDraft('');
      navigate('/messages');
    } catch (err) {
      showToast(err.response?.data?.message || 'Could not send message', 'error');
    } finally {
      setSending(false);
    }
  };

  const loadReviews = () => {
    api.get(`/products/${id}/reviews`).then((res) => setReviews(res.data)).catch(() => {});
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    if (!reviewRating) {
      setReviewError('Please select a star rating.');
      return;
    }
    setSubmittingReview(true);
    try {
      await api.post(`/products/${id}/reviews`, { rating: reviewRating, comment: reviewComment.trim() });
      showToast('Review submitted', 'success');
      setReviewRating(0);
      setReviewComment('');
      loadReviews();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <p className="text-xs text-slate-400 mb-4">
          Home / {product.category?.name} / <span className="text-slate-600">{product.name}</span>
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
            {product.images?.[0] ? (
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-300">No image</div>
            )}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
              Sold by: {product.seller?.storeName}
              <button
                onClick={handleStartChat}
                className="inline-flex items-center gap-1 text-xs text-brand-600 font-medium hover:text-brand-700"
              >
                <MessageCircle className="w-3.5 h-3.5" /> Message seller
              </button>
            </p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{product.ratingsAverage?.toFixed(1)}</span>
              <span className="text-sm text-slate-400">({product.ratingsCount} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl font-extrabold">Rs. {price?.toLocaleString()}</span>
              {product.discountPrice > 0 && (
                <span className="text-slate-400 line-through">Rs. {product.price?.toLocaleString()}</span>
              )}
            </div>

            <p className="text-sm text-slate-600 mt-4 leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center border border-slate-300 rounded-lg">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 text-slate-500">-</button>
                <span className="px-3 text-sm font-medium">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="px-3 py-2 text-slate-500">+</button>
              </div>
              <button onClick={() => addToCart(product, qty)} className="btn-outline flex-1">Add to cart</button>
              <button onClick={handleBuyNow} className="btn-primary flex-1 flex items-center justify-center gap-1.5">
                <Zap className="w-4 h-4" /> Buy now
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className="w-11 h-11 shrink-0 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors"
              >
                <Heart className={`w-5 h-5 transition-all ${isWishlisted(product._id) ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2">{product.stock} in stock</p>

            <div className="grid grid-cols-3 gap-3 mt-8 text-center text-xs text-slate-500">
              <div className="card p-3 flex flex-col items-center gap-1"><ShieldCheck className="w-4 h-4 text-brand-600" /> Secure payment</div>
              <div className="card p-3 flex flex-col items-center gap-1"><Truck className="w-4 h-4 text-brand-600" /> Fast delivery</div>
              <div className="card p-3 flex flex-col items-center gap-1"><RefreshCw className="w-4 h-4 text-brand-600" /> Easy returns</div>
            </div>
          </div>
        </div>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-bold text-lg mb-4">Reviews ({reviews.length})</h2>

          {user && user.role === 'customer' && (
            <form id="write-review" onSubmit={handleSubmitReview} className="card p-4 mb-6 scroll-mt-24">
              <p className="text-sm font-medium mb-2">Write a review</p>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setReviewRating(n)}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  >
                    <Star className={`w-6 h-6 ${n <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                className="input"
                placeholder="Share your thoughts about this product (optional)..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
              />
              {reviewError && <p className="text-xs text-red-500 mt-2">{reviewError}</p>}
              <button disabled={submittingReview} className="btn-primary mt-3 !px-5 !py-2 text-sm">
                {submittingReview ? 'Submitting...' : 'Submit review'}
              </button>
              <p className="text-xs text-slate-400 mt-2">
                You can only review products you've purchased and received.
              </p>
            </form>
          )}

          {reviews.length === 0 ? (
            <p className="text-sm text-slate-400">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div key={r._id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{r.user?.name}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs">{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="card p-5 w-full max-w-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm">Message {product.seller?.storeName}</h3>
              <button onClick={() => setChatOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSendChat} className="space-y-3">
              <textarea
                autoFocus
                required
                rows={4}
                className="input"
                placeholder={`Ask about "${product.name}"...`}
                value={chatDraft}
                onChange={(e) => setChatDraft(e.target.value)}
              />
              <button disabled={sending} className="btn-primary w-full text-sm">
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}