import api from "./api";

export const reportService = {
  getReports: (params) => api.get("/reports", { params }),
  getMenuItemSales: (params) => api.get("/reports/menu-items", { params }),
};
