// services/followServices.js
import api from "./api";

// ✅ Follow/unfollow toggle karta hai. Agar user login nahi hai,
// backend 401 dega — caller (component) usse handle karke login
// page pe redirect karega.
export const toggleFollow = async (shopId) => {
  try {
    const response = await api.post(`/follow/${shopId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getFollowedShops = async () => {
  try {
    const response = await api.get("/follow");
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
