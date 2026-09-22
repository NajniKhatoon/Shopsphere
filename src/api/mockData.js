// // In-browser mock "backend" for ShopSphere.
// // Replaces all real HTTP calls with data kept in localStorage, so the
// // frontend runs fully standalone with no server required.

// const DB_KEY = 'shopsphere_mock_db';

// export const genId = () => {
//   const chars = '0123456789abcdef';
//   let out = '';
//   for (let i = 0; i < 24; i++) out += chars[Math.floor(Math.random() * 16)];
//   return out;
// };

// export class ApiError extends Error {
//   constructor(status, message) {
//     super(message);
//     this.response = { status, data: { message } };
//   }
// }

// const img = (seed) => `https://picsum.photos/seed/${seed}/600/600`;

// function buildSeed() {
//   const categories = [
//     { _id: 'cat-electronics', name: 'Electronics', productCount: 1200 },
//     { _id: 'cat-fashion', name: 'Fashion', productCount: 2200 },
//     { _id: 'cat-beauty', name: 'Beauty', productCount: 1800 },
//     { _id: 'cat-home', name: 'Home & Living', productCount: 1500 },
//     { _id: 'cat-books', name: 'Books', productCount: 1200 },
//     { _id: 'cat-gaming', name: 'Toys & Games', productCount: 900 },
//     { _id: 'cat-gaming-consoles', name: 'Gaming', productCount: 850 },
//     { _id: 'cat-sports', name: 'Sports', productCount: 700 },
//     { _id: 'cat-automotive', name: 'Automotive', productCount: 500 },
//     { _id: 'cat-medicine', name: 'Medicine', productCount: 400 },
//     { _id: 'cat-baby', name: 'Baby & Kids', productCount: 650 },
//     { _id: 'cat-grocery', name: 'Grocery', productCount: 1100 },
//   ];

//   const users = [
//     { _id: 'u-customer', name: 'Sita Gurung', email: 'customer@shopsphere.com', password: 'password123', role: 'customer', isActive: true },
//     { _id: 'u-seller', name: 'Raj Sharma', email: 'seller@shopsphere.com', password: 'password123', role: 'seller', isActive: true },
//     { _id: 'u-admin', name: 'Admin User', email: 'admin@shopsphere.com', password: 'password123', role: 'admin', isActive: true },
//   ];

//   const sellerProfiles = [
//     {
//       _id: 'sp-1',
//       storeName: 'TechBazaar Nepal',
//       storeDescription: 'Electronics and gaming gear.',
//       approvalStatus: 'approved',
//       user: { _id: 'u-seller', email: 'seller@shopsphere.com', name: 'Raj Sharma' },
//     },
//     {
//       _id: 'sp-2',
//       storeName: 'Nepal Home & Style',
//       storeDescription: 'Fashion, beauty, home and books.',
//       approvalStatus: 'approved',
//       user: { _id: 'u-seller-2', email: 'homestyle@shopsphere.com', name: 'Anita Rai' },
//     },
//   ];

//   const sellerA = { _id: 'u-seller', storeName: 'TechBazaar Nepal' };
//   const sellerB = { _id: 'u-seller-2', storeName: 'Nepal Home & Style' };

//   const cat = (id) => categories.find((c) => c._id === id);

//   const products = [
//     { _id: 'p-1', name: 'Wireless Bluetooth Earbuds', category: cat('cat-electronics'), price: 3499, discountPrice: 2999, stock: 45, description: 'Crisp sound, 24h battery with the charging case, and a snug in-ear fit.', images: [img('earbuds')], seller: sellerA, ratingsAverage: 4.4, ratingsCount: 2, isActive: true },
//     { _id: 'p-2', name: 'Smart Fitness Watch', category: cat('cat-electronics'), price: 6999, discountPrice: 0, stock: 20, description: 'Track heart rate, sleep, and workouts with a week-long battery life.', images: [img('smartwatch')], seller: sellerA, ratingsAverage: 4.1, ratingsCount: 0, isActive: true },
//     { _id: 'p-3', name: 'Portable Power Bank 20000mAh', category: cat('cat-electronics'), price: 2199, discountPrice: 1799, stock: 60, description: 'Fast-charge two devices at once with this high-capacity power bank.', images: [img('powerbank')], seller: sellerA, ratingsAverage: 4.6, ratingsCount: 0, isActive: true },
//     { _id: 'p-4', name: "Men's Slim Fit Cotton Shirt", category: cat('cat-fashion'), price: 1499, discountPrice: 0, stock: 80, description: 'Breathable cotton shirt with a tailored slim fit, perfect for daily wear.', images: [img('shirt')], seller: sellerB, ratingsAverage: 4.0, ratingsCount: 1, isActive: true },
//     { _id: 'p-5', name: "Women's Handloom Cotton Kurta", category: cat('cat-fashion'), price: 2299, discountPrice: 1899, stock: 35, description: 'Handwoven cotton kurta with traditional Nepali embroidery detail.', images: [img('kurta')], seller: sellerB, ratingsAverage: 4.7, ratingsCount: 0, isActive: true },
//     { _id: 'p-6', name: 'Organic Face Serum with Vitamin C', category: cat('cat-beauty'), price: 899, discountPrice: 0, stock: 100, description: 'Brightens skin tone and evens texture with 10% vitamin C.', images: [img('serum')], seller: sellerB, ratingsAverage: 4.3, ratingsCount: 0, isActive: true },
//     { _id: 'p-7', name: 'Herbal Shampoo Bar', category: cat('cat-beauty'), price: 449, discountPrice: 349, stock: 150, description: 'Plastic-free shampoo bar made with natural herbal extracts.', images: [img('shampoo')], seller: sellerB, ratingsAverage: 4.2, ratingsCount: 0, isActive: true },
//     { _id: 'p-8', name: 'Ceramic Dinner Set (16 pcs)', category: cat('cat-home'), price: 4499, discountPrice: 3799, stock: 25, description: 'A complete 16-piece ceramic dinner set for everyday and special occasions.', images: [img('dinnerset')], seller: sellerB, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-9', name: 'Cotton Bedsheet Set (Queen)', category: cat('cat-home'), price: 1899, discountPrice: 0, stock: 40, description: 'Soft 300-thread-count cotton bedsheet set with two pillow covers.', images: [img('bedsheet')], seller: sellerB, ratingsAverage: 4.0, ratingsCount: 0, isActive: true },
//     { _id: 'p-10', name: 'The Himalayan Trails — Travel Memoir', category: cat('cat-books'), price: 599, discountPrice: 0, stock: 70, description: 'A memoir following trekking routes across the Nepal Himalaya.', images: [img('book1')], seller: sellerB, ratingsAverage: 4.8, ratingsCount: 0, isActive: true },
//     { _id: 'p-11', name: 'Learn Nepali in 30 Days', category: cat('cat-books'), price: 449, discountPrice: 0, stock: 90, description: 'A beginner-friendly guide to conversational Nepali.', images: [img('book2')], seller: sellerB, ratingsAverage: 3.9, ratingsCount: 0, isActive: true },
//     { _id: 'p-12', name: 'Wireless Gaming Controller', category: cat('cat-gaming'), price: 3999, discountPrice: 3499, stock: 30, description: 'Low-latency wireless controller compatible with PC and most consoles.', images: [img('controller')], seller: sellerA, ratingsAverage: 4.4, ratingsCount: 0, isActive: true },
//     { _id: 'p-13', name: 'Mechanical Gaming Keyboard RGB', category: cat('cat-gaming'), price: 5499, discountPrice: 0, stock: 22, description: 'Hot-swappable mechanical switches with per-key RGB lighting.', images: [img('keyboard')], seller: sellerA, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-14', name: 'Yoga Mat with Carry Strap', category: cat('cat-sports'), price: 1299, discountPrice: 999, stock: 55, description: 'Non-slip 6mm cushioned mat, lightweight and easy to carry to class.', images: [img('yogamat')], seller: sellerB, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-15', name: 'Adjustable Dumbbell Set (20kg)', category: cat('cat-sports'), price: 8499, discountPrice: 0, stock: 15, description: 'Space-saving adjustable dumbbells for home strength training.', images: [img('dumbbell')], seller: sellerA, ratingsAverage: 4.6, ratingsCount: 0, isActive: true },
//     { _id: 'p-16', name: 'Football Size 5', category: cat('cat-sports'), price: 1899, discountPrice: 1599, stock: 40, description: 'Match-quality stitched football for turf and grass pitches.', images: [img('football')], seller: sellerA, ratingsAverage: 4.3, ratingsCount: 0, isActive: true },
//     { _id: 'p-17', name: 'Car Dash Camera 1080p', category: cat('cat-automotive'), price: 3299, discountPrice: 2799, stock: 28, description: 'Loop-recording dash cam with night vision and wide-angle lens.', images: [img('dashcam')], seller: sellerA, ratingsAverage: 4.2, ratingsCount: 0, isActive: true },
//     { _id: 'p-18', name: 'Microfiber Car Wash Cloth (Pack of 6)', category: cat('cat-automotive'), price: 799, discountPrice: 0, stock: 90, description: 'Scratch-free microfiber cloths for a streak-free shine.', images: [img('carcloth')], seller: sellerB, ratingsAverage: 4.4, ratingsCount: 0, isActive: true },
//     { _id: 'p-19', name: 'Universal Phone Mount for Car', category: cat('cat-automotive'), price: 999, discountPrice: 799, stock: 65, description: 'One-hand operation dashboard and windshield mount for any phone.', images: [img('phonemount')], seller: sellerA, ratingsAverage: 4.1, ratingsCount: 0, isActive: true },
//     { _id: 'p-20', name: 'Digital Thermometer', category: cat('cat-medicine'), price: 349, discountPrice: 0, stock: 120, description: 'Fast 10-second oral, underarm, or rectal temperature reading.', images: [img('thermometer')], seller: sellerB, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-21', name: 'First Aid Kit (Home & Travel)', category: cat('cat-medicine'), price: 1299, discountPrice: 999, stock: 50, description: 'Compact first aid kit with bandages, antiseptic, and basic medical tools.', images: [img('firstaid')], seller: sellerB, ratingsAverage: 4.7, ratingsCount: 0, isActive: true },
//     { _id: 'p-22', name: 'Blood Pressure Monitor', category: cat('cat-medicine'), price: 2799, discountPrice: 0, stock: 35, description: 'Automatic upper-arm BP monitor with large digital display.', images: [img('bpmonitor')], seller: sellerB, ratingsAverage: 4.4, ratingsCount: 0, isActive: true },
//     { _id: 'p-23', name: 'Baby Diapers (Pack of 50)', category: cat('cat-baby'), price: 1899, discountPrice: 1599, stock: 80, description: 'Ultra-soft, leak-proof diapers with a 12-hour dryness guarantee.', images: [img('diapers')], seller: sellerB, ratingsAverage: 4.6, ratingsCount: 0, isActive: true },
//     { _id: 'p-24', name: 'Baby Stroller (Foldable)', category: cat('cat-baby'), price: 12999, discountPrice: 10999, stock: 12, description: 'Lightweight foldable stroller with adjustable canopy and recline.', images: [img('stroller')], seller: sellerB, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-25', name: 'Baby Feeding Bottle Set', category: cat('cat-baby'), price: 999, discountPrice: 0, stock: 60, description: 'BPA-free anti-colic feeding bottles, pack of 3 with different flow rates.', images: [img('bottleset')], seller: sellerB, ratingsAverage: 4.3, ratingsCount: 0, isActive: true },
//     { _id: 'p-26', name: 'Basmati Rice (5kg)', category: cat('cat-grocery'), price: 899, discountPrice: 0, stock: 100, description: 'Premium long-grain aged basmati rice, aromatic and fluffy when cooked.', images: [img('rice')], seller: sellerB, ratingsAverage: 4.6, ratingsCount: 0, isActive: true },
//     { _id: 'p-27', name: 'Cold-Pressed Mustard Oil (1L)', category: cat('cat-grocery'), price: 429, discountPrice: 379, stock: 90, description: 'Traditionally cold-pressed mustard oil with rich aroma and flavor.', images: [img('mustardoil')], seller: sellerB, ratingsAverage: 4.4, ratingsCount: 0, isActive: true },
//     { _id: 'p-28', name: 'Next-Gen Gaming Console 1TB', category: cat('cat-gaming-consoles'), price: 54999, discountPrice: 49999, stock: 10, description: '4K gaming console with 1TB storage, ray tracing, and ultra-fast load times.', images: [img('console')], seller: sellerA, ratingsAverage: 4.8, ratingsCount: 0, isActive: true },
//     { _id: 'p-29', name: 'Gaming Headset with Mic', category: cat('cat-gaming-consoles'), price: 2999, discountPrice: 2499, stock: 40, description: '7.1 surround sound gaming headset with noise-cancelling mic and RGB lighting.', images: [img('headset')], seller: sellerA, ratingsAverage: 4.5, ratingsCount: 0, isActive: true },
//     { _id: 'p-30', name: 'Gaming Chair (Ergonomic)', category: cat('cat-gaming-consoles'), price: 18999, discountPrice: 15999, stock: 8, description: 'Ergonomic racing-style gaming chair with lumbar support and reclining back.', images: [img('gamingchair')], seller: sellerA, ratingsAverage: 4.6, ratingsCount: 0, isActive: true },
//   ];

//   const reviewsByProduct = {
//     'p-1': [
//       { _id: genId(), user: { name: 'Bibek Thapa' }, rating: 5, comment: 'Great sound quality and the battery really does last all day.' },
//       { _id: genId(), user: { name: 'Puja Shrestha' }, rating: 4, comment: 'Comfortable fit, though the case feels a bit bulky.' },
//     ],
//     'p-4': [
//       { _id: genId(), user: { name: 'Nabin Adhikari' }, rating: 4, comment: 'Good fabric, fits true to size.' },
//     ],
//   };

//   const now = Date.now();
//   const day = 24 * 60 * 60 * 1000;

//   const orders = [
//     {
//       _id: genId(),
//       customer: { _id: 'u-customer', name: 'Sita Gurung' },
//       items: [
//         { product: 'p-1', name: 'Wireless Bluetooth Earbuds', image: img('earbuds'), price: 2999, quantity: 1, sellerId: 'u-seller' },
//       ],
//       shippingAddress: { fullName: 'Sita Gurung', phone: '9800000000', street: 'Baneshwor', city: 'Kathmandu', district: 'Kathmandu', country: 'Nepal' },
//       paymentMethod: 'cod',
//       orderStatus: 'delivered',
//       itemsPrice: 2999,
//       shippingPrice: 0,
//       taxPrice: 390,
//       totalAmount: 3389,
//       createdAt: new Date(now - 6 * day).toISOString(),
//     },
//     {
//       _id: genId(),
//       customer: { _id: 'u-customer', name: 'Sita Gurung' },
//       items: [
//         { product: 'p-4', name: "Men's Slim Fit Cotton Shirt", image: img('shirt'), price: 1499, quantity: 2, sellerId: 'u-seller-2' },
//       ],
//       shippingAddress: { fullName: 'Sita Gurung', phone: '9800000000', street: 'Baneshwor', city: 'Kathmandu', district: 'Kathmandu', country: 'Nepal' },
//       paymentMethod: 'esewa',
//       orderStatus: 'shipped',
//       itemsPrice: 2998,
//       shippingPrice: 150,
//       taxPrice: 390,
//       totalAmount: 3538,
//       createdAt: new Date(now - 1 * day).toISOString(),
//     },
//   ];

//   const conversations = [
//     {
//       _id: 'conv-1',
//       sellerId: 'u-seller',
//       customer: { name: 'Sita Gurung' },
//       lastMessage: 'Hi, does the earbuds case come in black too?',
//       unread: true,
//       updatedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
//       messages: [
//         { _id: genId(), from: 'customer', text: 'Hi, does the earbuds case come in black too?', createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString() },
//       ],
//     },
//     {
//       _id: 'conv-2',
//       sellerId: 'u-seller',
//       customer: { name: 'Bibek Thapa' },
//       lastMessage: 'Thanks for the fast delivery!',
//       unread: false,
//       updatedAt: new Date(now - 1 * day).toISOString(),
//       messages: [
//         { _id: genId(), from: 'customer', text: 'When will my order ship?', createdAt: new Date(now - 2 * day).toISOString() },
//         { _id: genId(), from: 'seller', text: "It's shipping out today, you'll get a tracking link shortly.", createdAt: new Date(now - 2 * day + 3600000).toISOString() },
//         { _id: genId(), from: 'customer', text: 'Thanks for the fast delivery!', createdAt: new Date(now - 1 * day).toISOString() },
//       ],
//     },
//     {
//       _id: 'conv-3',
//       sellerId: 'u-seller',
//       customer: { name: 'Puja Shrestha' },
//       lastMessage: 'Is the power bank compatible with laptops?',
//       unread: true,
//       updatedAt: new Date(now - 3 * day).toISOString(),
//       messages: [
//         { _id: genId(), from: 'customer', text: 'Is the power bank compatible with laptops?', createdAt: new Date(now - 3 * day).toISOString() },
//       ],
//     },
//   ];

//   return { categories, users, sellerProfiles, products, reviewsByProduct, orders, conversations };
// }

// function load() {
//   try {
//     const raw = localStorage.getItem(DB_KEY);
//     if (raw) {
//       const parsed = JSON.parse(raw);
//       // Patch older seeds that predate a schema addition.
//       if (!parsed.conversations) parsed.conversations = buildSeed().conversations;
//       return parsed;
//     }
//   } catch {
//     // fall through to reseed
//   }
//   const seeded = buildSeed();
//   localStorage.setItem(DB_KEY, JSON.stringify(seeded));
//   return seeded;
// }

// let db = load();

// function save() {
//   localStorage.setItem(DB_KEY, JSON.stringify(db));
// }

// export function resetMockData() {
//   db = buildSeed();
//   save();
// }

// function currentUser() {
//   try {
//     const stored = localStorage.getItem('shopsphere_user');
//     return stored ? JSON.parse(stored) : null;
//   } catch {
//     return null;
//   }
// }

// function requireUser() {
//   const user = currentUser();
//   if (!user) throw new ApiError(401, 'Not authenticated');
//   return user;
// }

// // ---- Auth ----
// export function login(email, password) {
//   const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
//   if (!user || user.password !== password) throw new ApiError(401, 'Invalid email or password');
//   if (!user.isActive) throw new ApiError(403, 'This account has been deactivated');
//   return { _id: user._id, name: user.name, email: user.email, role: user.role, token: `mock-token-${user._id}` };
// }

// export function register(name, email, password, role) {
//   if (db.users.some((u) => u.email.toLowerCase() === String(email).toLowerCase())) {
//     throw new ApiError(409, 'An account with this email already exists');
//   }
//   const user = { _id: genId(), name, email, password, role: role === 'seller' ? 'seller' : 'customer', isActive: true };
//   db.users.push(user);
//   save();
//   return { _id: user._id, name: user.name, email: user.email, role: user.role, token: `mock-token-${user._id}` };
// }

// // ---- Categories ----
// export function getCategories() {
//   return db.categories;
// }

// export function createCategory(name) {
//   const category = { _id: genId(), name };
//   db.categories.push(category);
//   save();
//   return category;
// }

// export function deleteCategory(id) {
//   const inUse = db.products.some((p) => p.category?._id === id);
//   if (inUse) throw new ApiError(400, 'Cannot delete a category that still has products in it');
//   db.categories = db.categories.filter((c) => c._id !== id);
//   save();
// }

// // ---- Products ----
// export function getProducts({ keyword = '', category = '', sort = '', limit = null } = {}) {
//   let list = db.products.filter((p) => p.isActive);
//   if (keyword) {
//     const k = keyword.toLowerCase();
//     list = list.filter((p) => p.name.toLowerCase().includes(k) || p.description.toLowerCase().includes(k));
//   }
//   if (category) list = list.filter((p) => p.category?._id === category);
//   if (sort === 'price_asc') list = [...list].sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
//   else if (sort === 'price_desc') list = [...list].sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
//   else if (sort === 'rating') list = [...list].sort((a, b) => b.ratingsAverage - a.ratingsAverage);
//   if (limit) list = list.slice(0, Number(limit));
//   return { products: list };
// }

// export function getProductById(id) {
//   const product = db.products.find((p) => p._id === id);
//   if (!product) throw new ApiError(404, 'Product not found');
//   return product;
// }

// export function getReviews(productId) {
//   return db.reviewsByProduct[productId] || [];
// }

// export function getSellerReviews() {
//   const user = requireUser();
//   const myProductIds = new Set(db.products.filter((p) => p.seller?._id === user._id).map((p) => p._id));
//   const list = [];
//   Object.entries(db.reviewsByProduct).forEach(([pid, reviews]) => {
//     if (!myProductIds.has(pid)) return;
//     const product = db.products.find((p) => p._id === pid);
//     reviews.forEach((r) => list.push({ ...r, productId: pid, productName: product?.name, productImage: product?.images?.[0] }));
//   });
//   return list;
// }

// export function getAllReviews() {
//   const list = [];
//   Object.entries(db.reviewsByProduct).forEach(([pid, reviews]) => {
//     const product = db.products.find((p) => p._id === pid);
//     reviews.forEach((r) => list.push({ ...r, productId: pid, productName: product?.name, sellerName: product?.seller?.storeName }));
//   });
//   return list;
// }

// export function getSellerProducts() {
//   const user = requireUser();
//   return db.products.filter((p) => p.seller?._id === user._id);
// }

// export function createProduct(body) {
//   const user = requireUser();
//   const category = db.categories.find((c) => c._id === body.category);
//   const sellerProfile = db.sellerProfiles.find((s) => s.user._id === user._id);
//   const product = {
//     _id: genId(),
//     name: body.name,
//     category: category || null,
//     price: Number(body.price) || 0,
//     discountPrice: 0,
//     stock: Number(body.stock) || 0,
//     description: body.description || '',
//     images: body.images?.length ? body.images : [img(genId())],
//     seller: { _id: user._id, storeName: sellerProfile?.storeName || user.name },
//     ratingsAverage: 0,
//     ratingsCount: 0,
//     isActive: true,
//   };
//   db.products.unshift(product);
//   save();
//   return product;
// }

// export function deleteProduct(id) {
//   const user = requireUser();
//   const product = db.products.find((p) => p._id === id);
//   if (!product) throw new ApiError(404, 'Product not found');
//   if (product.seller?._id !== user._id) throw new ApiError(403, 'Not allowed to delete this product');
//   db.products = db.products.filter((p) => p._id !== id);
//   save();
// }

// // ---- Orders ----
// export function createOrder(body) {
//   const user = requireUser();
//   const items = (body.items || []).map(({ productId, quantity }) => {
//     const product = db.products.find((p) => p._id === productId);
//     if (!product) throw new ApiError(400, 'One of the products in your cart no longer exists');
//     const price = product.discountPrice > 0 ? product.discountPrice : product.price;
//     return {
//       product: product._id,
//       name: product.name,
//       image: product.images?.[0] || '',
//       price,
//       quantity,
//       sellerId: product.seller?._id,
//     };
//   });
//   const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
//   const shippingPrice = itemsPrice > 5000 || itemsPrice === 0 ? 0 : 150;
//   const taxPrice = Math.round(itemsPrice * 0.13);
//   const totalAmount = itemsPrice + shippingPrice + taxPrice;

//   const order = {
//     _id: genId(),
//     customer: { _id: user._id, name: user.name },
//     items,
//     shippingAddress: { ...body.shippingAddress, country: 'Nepal' },
//     paymentMethod: body.paymentMethod,
//     orderStatus: 'placed',
//     itemsPrice,
//     shippingPrice,
//     taxPrice,
//     totalAmount,
//     createdAt: new Date().toISOString(),
//   };
//   db.orders.unshift(order);
//   save();
//   return order;
// }

// export function getMyOrders() {
//   const user = requireUser();
//   return db.orders.filter((o) => o.customer._id === user._id);
// }

// export function getOrderById(id) {
//   const order = db.orders.find((o) => o._id === id);
//   if (!order) throw new ApiError(404, 'Order not found');
//   return order;
// }

// export function getAllOrders() {
//   return db.orders;
// }

// export function getSellerOrders() {
//   const user = requireUser();
//   return db.orders.filter((o) => o.items.some((i) => i.sellerId === user._id));
// }

// export function updateOrderStatus(orderId, status) {
//   const order = db.orders.find((o) => o._id === orderId);
//   if (!order) throw new ApiError(404, 'Order not found');
//   order.orderStatus = status;
//   save();
//   return order;
// }

// // ---- Admin ----
// function salesByDay(orders) {
//   const days = {};
//   for (let i = 6; i >= 0; i--) {
//     const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
//     days[d.toISOString().slice(0, 10)] = 0;
//   }
//   orders.forEach((o) => {
//     const key = o.createdAt.slice(0, 10);
//     if (key in days) days[key] += o.totalAmount;
//   });
//   return days;
// }

// export function getAdminStats() {
//   return {
//     totalUsers: db.users.length,
//     totalSellers: db.sellerProfiles.length,
//     totalProducts: db.products.length,
//     totalOrders: db.orders.length,
//     salesByDay: salesByDay(db.orders),
//   };
// }

// export function getSellers() {
//   return db.sellerProfiles;
// }

// export function getAdminReports() {
//   const salesByCategory = {};
//   db.orders.forEach((o) => {
//     o.items.forEach((i) => {
//       const product = db.products.find((p) => p._id === i.product);
//       const catName = product?.category?.name || 'Other';
//       salesByCategory[catName] = (salesByCategory[catName] || 0) + i.price * i.quantity;
//     });
//   });

//   const salesByProduct = {};
//   db.orders.forEach((o) => {
//     o.items.forEach((i) => {
//       salesByProduct[i.name] = (salesByProduct[i.name] || 0) + i.price * i.quantity;
//     });
//   });
//   const topProducts = Object.entries(salesByProduct)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 5)
//     .map(([name, sales]) => ({ name, sales }));

//   const totalRevenue = db.orders.reduce((sum, o) => sum + o.totalAmount, 0);

//   return {
//     totalRevenue,
//     salesByCategory,
//     topProducts,
//     salesByDay: salesByDay(db.orders),
//   };
// }

// export function updateSellerStatus(id, approvalStatus) {
//   const seller = db.sellerProfiles.find((s) => s._id === id);
//   if (!seller) throw new ApiError(404, 'Seller not found');
//   seller.approvalStatus = approvalStatus;
//   save();
//   return seller;
// }

// export function getUsers() {
//   return db.users;
// }

// export function updateUserStatus(id, isActive) {
//   const user = db.users.find((u) => u._id === id);
//   if (!user) throw new ApiError(404, 'User not found');
//   user.isActive = isActive;
//   save();
//   return user;
// }

// // ---- Seller ----
// export function getSellerStats() {
//   const user = requireUser();
//   const myProducts = db.products.filter((p) => p.seller?._id === user._id);
//   const myOrders = db.orders.filter((o) => o.items.some((i) => i.sellerId === user._id));
//   const totalSales = myOrders.reduce(
//     (sum, o) => sum + o.items.filter((i) => i.sellerId === user._id).reduce((s, i) => s + i.price * i.quantity, 0),
//     0
//   );
//   return {
//     totalSales,
//     totalOrders: myOrders.length,
//     totalProducts: myProducts.length,
//     salesByDay: salesByDay(myOrders),
//   };
// }

// export function getSellerEarnings() {
//   const user = requireUser();
//   const myOrders = db.orders.filter((o) => o.items.some((i) => i.sellerId === user._id));
//   const byProduct = {};
//   myOrders.forEach((o) => {
//     o.items.filter((i) => i.sellerId === user._id).forEach((i) => {
//       byProduct[i.name] = (byProduct[i.name] || 0) + i.price * i.quantity;
//     });
//   });
//   const totalEarnings = Object.values(byProduct).reduce((a, b) => a + b, 0);
//   const pending = Math.round(totalEarnings * 0.15);
//   const withdrawn = totalEarnings - pending;
//   return {
//     totalEarnings,
//     pending,
//     withdrawn,
//     byProduct: Object.entries(byProduct).map(([name, amount]) => ({ name, amount })).sort((a, b) => b.amount - a.amount),
//     salesByDay: salesByDay(myOrders),
//   };
// }

// // ---- Messages ----
// export function getConversations() {
//   const user = requireUser();
//   return (db.conversations || [])
//     .filter((c) => c.sellerId === user._id)
//     .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
// }

// export function sendMessage(conversationId, text) {
//   const conversation = db.conversations.find((c) => c._id === conversationId);
//   if (!conversation) throw new ApiError(404, 'Conversation not found');
//   conversation.messages.push({ _id: genId(), from: 'seller', text, createdAt: new Date().toISOString() });
//   conversation.lastMessage = text;
//   conversation.updatedAt = new Date().toISOString();
//   conversation.unread = false;
//   save();
//   return conversation;
// }

// // ---- Profile ----
// export function updateProfile(userId, updates) {
//   const user = db.users.find((u) => u._id === userId);
//   if (!user) throw new ApiError(404, 'User not found');
//   if (updates.name) user.name = updates.name;
//   if (updates.email) user.email = updates.email;
//   const sellerProfile = db.sellerProfiles.find((s) => s.user._id === userId);
//   if (sellerProfile) {
//     if (updates.storeName) sellerProfile.storeName = updates.storeName;
//     if (updates.storeDescription !== undefined) sellerProfile.storeDescription = updates.storeDescription;
//     sellerProfile.user.name = user.name;
//     sellerProfile.user.email = user.email;
//   }
//   save();
//   return { _id: user._id, name: user.name, email: user.email, role: user.role };
// }

// export function applyAsSeller(form) {
//   const user = requireUser();
//   const existing = db.sellerProfiles.find((s) => s.user._id === user._id);
//   if (existing) {
//     existing.storeName = form.storeName;
//     existing.storeDescription = form.storeDescription;
//     existing.approvalStatus = 'pending';
//   } else {
//     db.sellerProfiles.push({
//       _id: genId(),
//       storeName: form.storeName,
//       storeDescription: form.storeDescription,
//       approvalStatus: 'pending',
//       user: { _id: user._id, email: user.email, name: user.name },
//     });
//   }
//   save();
// }
