import api from "./api";

// ✅ lat, lng, radius — MapView se pass hoga
export const getShops = async ({ lat, lng, radius = 5, page = 1, limit = 20 } = {}) => {
  try {
    const params = { page, limit };
    if (lat && lng) {
      params.lat    = lat;
      params.lng    = lng;
      params.radius = radius; // km
    }
    const res = await api.get("/shops", { params });
    return res.data;
  } catch (err) {
    console.warn("Get shops error:", err);
    throw err;
  }
};

export const createShop = async (data) => {
  const res = await api.post("/shops/create", data);
  return res.data;
};

export const toggleShopStatus = async (shopId) => {
  const res = await api.patch(`/shops/${shopId}/toggle-status`);
  return res.data;
};

// ✅ Public — login zaroori nahi. Call/WhatsApp button click hone par
// silently owner-analytics ke liye track karta hai.
export const trackContactClick = async (shopId, type) => {
  try {
    await api.post(`/shops/${shopId}/track-contact`, { type });
  } catch {
    // silent fail — tracking fail hone se user ka call/WhatsApp block nahi hona chahiye
  }
};

export const getMyShops = async () => {
  const res = await api.get("/shops/my-shops");
  return res.data;
};

// ✅ Ek shop ki poori detail (Edit form pre-fill karne ke liye)
export const getShopById = async (shopId) => {
  const res = await api.get(`/shops/${shopId}`);
  return res.data;
};

// ✅ Shop details edit karo — naam, location (permanent shift), etc.
// ✅ Quick status-note update — "3 aloo bache hain" jaisa
export const updateStatusNote = async (shopId, statusNote) => {
  const res = await api.patch(`/shops/${shopId}/status-note`, { statusNote });
  return res.data;
};

export const updateShop = async (shopId, data) => {
  const res = await api.patch(`/shops/${shopId}`, data);
  return res.data;
};

// ✅ Backend ek page me max 50 shops deta hai. Pehle client sirf page 1 leta tha,
// isliye radius me 100 shops hone par bhi sirf 20 dikhti thi aur search bhi
// unhi 20 me chalti thi. Ab saare pages (hard cap 300 shops) fetch hote hain.
const NEARBY_PAGE_SIZE = 50;
const NEARBY_MAX_PAGES = 6;

export const getAllNearbyShops = async ({ lat, lng, radius }) => {
  const first = await getShops({ lat, lng, radius, page: 1, limit: NEARBY_PAGE_SIZE });
  const all = [...(first.shops || [])];
  const totalPages = Math.min(first.totalPages || 1, NEARBY_MAX_PAGES);

  if (totalPages > 1) {
    const rest = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) =>
        getShops({ lat, lng, radius, page: i + 2, limit: NEARBY_PAGE_SIZE })
          .then((r) => r.shops || [])
          .catch(() => []) // ek page fail ho to bhi baaki dikhao
      )
    );
    rest.forEach((list) => all.push(...list));
  }

  const seen = new Set();
  const shops = all.filter((s) => {
    const id = s._id || s.id;
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });

  return { shops, total: first.total || shops.length, truncated: (first.totalPages || 1) > NEARBY_MAX_PAGES };
};
