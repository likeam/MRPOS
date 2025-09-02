import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { reportService } from "../../services/reportService";

// Async thunks
export const fetchReports = createAsyncThunk(
  "reports/fetchReports",
  async (params, { rejectWithValue }) => {
    try {
      const response = await reportService.getReports(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchMenuItemSales = createAsyncThunk(
  "reports/fetchMenuItemSales",
  async (params, { rejectWithValue }) => {
    try {
      const response = await reportService.getMenuItemSales(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const reportSlice = createSlice({
  name: "reports",
  initialState: {
    dailyReport: null,
    weeklyReport: null,
    monthlyReport: null,
    menuItemSales: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearReports: (state) => {
      state.dailyReport = null;
      state.weeklyReport = null;
      state.monthlyReport = null;
      state.menuItemSales = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch reports
      .addCase(fetchReports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.loading = false;
        const { reportType } = action.meta.arg;

        if (reportType === "daily") {
          state.dailyReport = action.payload;
        } else if (reportType === "weekly") {
          state.weeklyReport = action.payload;
        } else if (reportType === "monthly") {
          state.monthlyReport = action.payload;
        }
      })
      .addCase(fetchReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch menu item sales
      .addCase(fetchMenuItemSales.fulfilled, (state, action) => {
        state.menuItemSales = action.payload;
      });
  },
});

export const { clearReports } = reportSlice.actions;
export default reportSlice.reducer;
