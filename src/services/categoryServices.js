// services/categoryServices.js
import api from "./api";

// ✅ activeOnly = true → sirf active categories milengi (shop-creation dropdown ke liye)
// activeOnly = false (default) → SAARI categories milengi (admin management page ke liye)
export const fetchCategories = async (activeOnly = false) => {
  try {
    const response = await api.get("/categories", {
      params: activeOnly ? { activeOnly: "true" } : {},
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createCategory = async (payload) => {
  try {
    const response = await api.post("/categories", payload);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const toggleCategory = async (id, isActive) => {
  try {
    const response = await api.patch(`/categories/${id}`, { isActive });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
