import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { tableService } from "../../services/tableService";
import { TABLE_STATUS } from "../../utils/constants";

// Async thunks
export const fetchTables = createAsyncThunk(
  "table/fetchTables",
  async (_, { rejectWithValue }) => {
    try {
      const response = await tableService.getTables();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createTable = createAsyncThunk(
  "table/createTable",
  async (tableData, { rejectWithValue }) => {
    try {
      const response = await tableService.createTable(tableData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateTable = createAsyncThunk(
  "table/updateTable",
  async ({ id, tableData }, { rejectWithValue }) => {
    try {
      const response = await tableService.updateTable(id, tableData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteTable = createAsyncThunk(
  "table/deleteTable",
  async (id, { rejectWithValue }) => {
    try {
      await tableService.deleteTable(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateTableStatus = createAsyncThunk(
  "table/updateTableStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await tableService.updateTable(id, { status });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const tableSlice = createSlice({
  name: "table",
  initialState: {
    tables: [],
    loading: false,
    error: null,
    selectedTable: null,
  },
  reducers: {
    setSelectedTable: (state, action) => {
      state.selectedTable = action.payload;
    },
    clearSelectedTable: (state) => {
      state.selectedTable = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    // Real-time table status update (for socket events)
    updateTableStatusLocal: (state, action) => {
      const { tableId, status } = action.payload;
      const table = state.tables.find((t) => t._id === tableId);
      if (table) {
        table.status = status;

        // If this is the selected table, update it too
        if (state.selectedTable && state.selectedTable._id === tableId) {
          state.selectedTable.status = status;
        }
      }
    },
    // Real-time table assignment (for socket events)
    assignTableToOrder: (state, action) => {
      const { tableId, orderId } = action.payload;
      const table = state.tables.find((t) => t._id === tableId);
      if (table) {
        table.status = TABLE_STATUS.OCCUPIED;
        table.currentOrder = orderId;

        // If this is the selected table, update it too
        if (state.selectedTable && state.selectedTable._id === tableId) {
          state.selectedTable.status = TABLE_STATUS.OCCUPIED;
          state.selectedTable.currentOrder = orderId;
        }
      }
    },
    // Real-time table release (for socket events)
    releaseTableFromOrder: (state, action) => {
      const { tableId } = action.payload;
      const table = state.tables.find((t) => t._id === tableId);
      if (table) {
        table.status = TABLE_STATUS.AVAILABLE;
        table.currentOrder = null;

        // If this is the selected table, update it too
        if (state.selectedTable && state.selectedTable._id === tableId) {
          state.selectedTable.status = TABLE_STATUS.AVAILABLE;
          state.selectedTable.currentOrder = null;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tables
      .addCase(fetchTables.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTables.fulfilled, (state, action) => {
        state.loading = false;
        state.tables = action.payload;
      })
      .addCase(fetchTables.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create table
      .addCase(createTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTable.fulfilled, (state, action) => {
        state.loading = false;
        state.tables.push(action.payload);
      })
      .addCase(createTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update table
      .addCase(updateTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTable.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.tables.findIndex(
          (table) => table._id === action.payload._id
        );
        if (index !== -1) {
          state.tables[index] = action.payload;

          // If this is the selected table, update it too
          if (
            state.selectedTable &&
            state.selectedTable._id === action.payload._id
          ) {
            state.selectedTable = action.payload;
          }
        }
      })
      .addCase(updateTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete table
      .addCase(deleteTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTable.fulfilled, (state, action) => {
        state.loading = false;
        state.tables = state.tables.filter(
          (table) => table._id !== action.payload
        );

        // If the deleted table was selected, clear selection
        if (state.selectedTable && state.selectedTable._id === action.payload) {
          state.selectedTable = null;
        }
      })
      .addCase(deleteTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update table status
      .addCase(updateTableStatus.fulfilled, (state, action) => {
        const index = state.tables.findIndex(
          (table) => table._id === action.payload._id
        );
        if (index !== -1) {
          state.tables[index] = action.payload;

          // If this is the selected table, update it too
          if (
            state.selectedTable &&
            state.selectedTable._id === action.payload._id
          ) {
            state.selectedTable = action.payload;
          }
        }
      });
  },
});

export const {
  setSelectedTable,
  clearSelectedTable,
  clearError,
  updateTableStatusLocal,
  assignTableToOrder,
  releaseTableFromOrder,
} = tableSlice.actions;

export default tableSlice.reducer;
