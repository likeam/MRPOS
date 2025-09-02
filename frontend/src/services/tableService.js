import api from "./api";

export const tableService = {
  getTables: () => api.get("/tables"),
  getTable: (id) => api.get(`/tables/${id}`),
  createTable: (data) => api.post("/tables", data),
  updateTable: (id, data) => api.put(`/tables/${id}`, data),
  deleteTable: (id) => api.delete(`/tables/${id}`),
};
