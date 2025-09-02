import api from "./api";

export const menuService = {
  getMenuItems: () => api.get("/menu/items"),
  getMenuItem: (id) => api.get(`/menu/items/${id}`),
  createMenuItem: (data) => api.post("/menu/items", data),
  updateMenuItem: (id, data) => api.put(`/menu/items/${id}`, data),
  deleteMenuItem: (id) => api.delete(`/menu/items/${id}`),
  getCategories: () => api.get("/menu/categories"),
  createCategory: (data) => api.post("/menu/categories", data),
};
