import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const client = axios.create({ baseURL: BASE_URL });

client.interceptors.request.use((config) => {
  try {
    const stored = localStorage.getItem('shopsphere_user');
    const token = stored ? JSON.parse(stored).token : null;
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch {
   
  }
  return config;
});

const STATIC_MAP = {
  'GET /admin/sellers': 'GET /sellers',
  'GET /admin/users': 'GET /users',
};

// Dynamic (regex) rules, tried in order, first match wins.
const DYNAMIC_RULES = [
  // PUT /admin/sellers/:id/status -> PATCH /sellers/:id/status
  { test: /^PUT \/admin\/sellers\/([^/]+)\/status$/, to: (m) => `PATCH /sellers/${m[1]}/status` },
  // PUT /admin/users/:id/status -> PATCH /users/:id/status
  { test: /^PUT \/admin\/users\/([^/]+)\/status$/, to: (m) => `PATCH /users/${m[1]}/status` },
  // PUT /orders/:orderId/items/:itemId/status -> PATCH /orders/:orderId/status
  { test: /^PUT \/orders\/([^/]+)\/items\/[^/]+\/status$/, to: (m) => `PATCH /orders/${m[1]}/status` },
  // PUT /users/:id/profile -> PUT /users/me (backend always updates the authenticated user)
  { test: /^PUT \/users\/[^/]+\/profile$/, to: () => 'PUT /users/me' },
  // GET /messages/mine -> GET /conversations/mine
  { test: /^GET \/messages\/mine$/, to: () => 'GET /conversations/mine' },
  // POST /messages/:id -> POST /conversations/:id/messages
  { test: /^POST \/messages\/([^/]+)$/, to: (m) => `POST /conversations/${m[1]}/messages` },
];

function resolve(method, path) {
  const key = `${method} ${path}`;
  if (STATIC_MAP[key]) return STATIC_MAP[key];
  for (const rule of DYNAMIC_RULES) {
    const m = key.match(rule.test);
    if (m) return rule.to(m);
  }
  return key;
}

function call(method, url, data) {
  const [rawPath, query] = url.split('?');
  const resolved = resolve(method, rawPath);
  const [realMethod, realPath] = resolved.split(' ');
  const fullUrl = query ? `${realPath}?${query}` : realPath;
  return client.request({ method: realMethod.toLowerCase(), url: fullUrl, data });
}

const api = {
  get: (url) => call('GET', url),
  post: (url, data) => call('POST', url, data),
  put: (url, data) => call('PUT', url, data),
  delete: (url) => call('DELETE', url),
};

export default api;