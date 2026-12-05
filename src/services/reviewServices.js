import api from "./api";

export const getShopReviews = async (shopId, page = 1) => {
  const res = await api.get(`/reviews/${shopId}`, { params: { page } });
  return res.data;
};

export const submitReview = async (shopId, { rating, comment, images }) => {
  const res = await api.post(`/reviews/${shopId}`, { rating, comment, images });
  return res.data;
};

export const deleteReview = async (reviewId) => {
  const res = await api.delete(`/reviews/${reviewId}`);
  return res.data;
};
