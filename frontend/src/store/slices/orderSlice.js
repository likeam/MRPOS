import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { orderService } from "../../services/orderService";
import { printKitchenOrder } from "../../services/printService";
import { sendBillViaWhatsApp } from "../../services/whatsappService";
import { ORDER_TYPES, ORDER_STATUS } from "../../utils/constants";
import { printBill } from "../../services/printService";

// Async thunks
export const submitOrder = createAsyncThunk(
  "order/submitOrder",
  async (orderData, { getState, rejectWithValue }) => {
    try {
      const { currentOrder } = getState().order;

      // Prepare the order data for API submission
      const orderToSubmit = {
        ...currentOrder,
        // Send only the table ID, not the entire table object
        table: currentOrder.table ? currentOrder.table._id : null,
        // Ensure menu items only contain IDs, not full objects
        items: currentOrder.items.map((item) => ({
          menuItem: item.menuItem, // This should already be just the ID
          quantity: item.quantity,
          price: item.price,
          notes: item.notes || "",
          printed: item.printed || false,
        })),
      };

      // Use the generic createOrder endpoint
      const response = await orderService.createOrder(orderToSubmit);

      // Handle printing based on order type
      switch (currentOrder.orderType) {
        case "dine-in":
          // For dine-in, only print bill (not kitchen order)
          await printBill(response.data);
          break;

        case "delivery":
          // For delivery, print both kitchen order and bill
          await printKitchenOrder(response.data);
          await printBill(response.data);
          await sendBillViaWhatsApp(response.data);
          break;

        case "takeaway":
          // For takeaway, print both kitchen order and bill
          await printKitchenOrder(response.data);
          await printBill(response.data);
          break;

        default:
          throw new Error("Invalid order type");
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchOrders = createAsyncThunk(
  "order/fetchOrders",
  async (params, { rejectWithValue }) => {
    try {
      const response = await orderService.getOrders(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  "order/updateOrderStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await orderService.updateOrderStatus(id, status);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchTableOrders = createAsyncThunk(
  "order/fetchTableOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await orderService.getTableOrders();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState: {
    currentOrder: {
      orderType: "dine-in",
      items: [],
      subtotal: 0,
      serviceCharge: 0,
      deliveryCharge: 0,
      total: 0,
      table: null,
      customer: null,
    },
    tableOrders: {}, // Store orders by table number
    orderHistory: [],
    loading: false,
    error: null,
  },
  reducers: {
    setOrderType: (state, action) => {
      state.currentOrder.orderType = action.payload;

      // Reset customer and table when order type changes
      if (action.payload !== "dine-in") {
        state.currentOrder.table = null;
      }

      if (action.payload !== "delivery") {
        state.currentOrder.customer = null;
      }

      // Recalculate totals
      state.currentOrder.subtotal = state.currentOrder.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // Apply service charge for dine-in
      if (action.payload === "dine-in") {
        state.currentOrder.serviceCharge = state.currentOrder.subtotal * 0.1;
      } else {
        state.currentOrder.serviceCharge = 0;
      }

      // Apply delivery charge for delivery
      if (action.payload === "delivery") {
        state.currentOrder.deliveryCharge = 5.99;
      } else {
        state.currentOrder.deliveryCharge = 0;
      }

      state.currentOrder.total =
        state.currentOrder.subtotal +
        state.currentOrder.serviceCharge +
        state.currentOrder.deliveryCharge;
    },

    setTable: (state, action) => {
      state.currentOrder.table = action.payload;

      // Load existing order for this table if it exists
      if (state.tableOrders[action.payload.tableNumber]) {
        state.currentOrder = {
          ...state.tableOrders[action.payload.tableNumber],
          table: action.payload,
        };
      }
    },

    setCustomer: (state, action) => {
      state.currentOrder.customer = action.payload;
    },

    addToOrder: (state, action) => {
      const { menuItem, name, price, quantity } = action.payload;
      const existingItem = state.currentOrder.items.find(
        (item) => item.menuItem === menuItem
      );

      if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.printed = false; // Mark as not printed for kitchen
      } else {
        state.currentOrder.items.push({
          menuItem,
          name,
          price,
          quantity,
          printed: false, // Not printed yet
        });
      }

      // Recalculate totals
      state.currentOrder.subtotal = state.currentOrder.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // Apply service charge for dine-in
      if (state.currentOrder.orderType === "dine-in") {
        state.currentOrder.serviceCharge = state.currentOrder.subtotal * 0.1;
      }

      state.currentOrder.total =
        state.currentOrder.subtotal +
        state.currentOrder.serviceCharge +
        state.currentOrder.deliveryCharge;

      // Save to table orders if it's a dine-in order with a table
      if (
        state.currentOrder.orderType === "dine-in" &&
        state.currentOrder.table
      ) {
        state.tableOrders[state.currentOrder.table.tableNumber] = {
          ...state.currentOrder,
        };
      }
    },

    updateQuantity: (state, action) => {
      const { itemId, quantity } = action.payload;
      const item = state.currentOrder.items.find(
        (item) => item.menuItem === itemId
      );

      if (item) {
        item.quantity = quantity;
        item.printed = false; // Mark as not printed for kitchen

        // Recalculate totals
        state.currentOrder.subtotal = state.currentOrder.items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );

        // Apply service charge for dine-in
        if (state.currentOrder.orderType === "dine-in") {
          state.currentOrder.serviceCharge = state.currentOrder.subtotal * 0.1;
        }

        state.currentOrder.total =
          state.currentOrder.subtotal +
          state.currentOrder.serviceCharge +
          state.currentOrder.deliveryCharge;

        // Save to table orders if it's a dine-in order with a table
        if (
          state.currentOrder.orderType === "dine-in" &&
          state.currentOrder.table
        ) {
          state.tableOrders[state.currentOrder.table.tableNumber] = {
            ...state.currentOrder,
          };
        }
      }
    },

    removeFromOrder: (state, action) => {
      state.currentOrder.items = state.currentOrder.items.filter(
        (item) => item.menuItem !== action.payload
      );

      // Recalculate totals
      state.currentOrder.subtotal = state.currentOrder.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // Apply service charge for dine-in
      if (state.currentOrder.orderType === "dine-in") {
        state.currentOrder.serviceCharge = state.currentOrder.subtotal * 0.1;
      }

      state.currentOrder.total =
        state.currentOrder.subtotal +
        state.currentOrder.serviceCharge +
        state.currentOrder.deliveryCharge;

      // Save to table orders if it's a dine-in order with a table
      if (
        state.currentOrder.orderType === "dine-in" &&
        state.currentOrder.table
      ) {
        state.tableOrders[state.currentOrder.table.tableNumber] = {
          ...state.currentOrder,
        };
      }
    },

    clearOrder: (state) => {
      state.currentOrder = {
        orderType: state.currentOrder.orderType,
        items: [],
        subtotal: 0,
        serviceCharge: 0,
        deliveryCharge: state.currentOrder.orderType === "delivery" ? 5.99 : 0,
        total: 0,
        table: state.currentOrder.table,
        customer: state.currentOrder.customer,
      };

      // Remove from table orders if it's a dine-in order with a table
      if (
        state.currentOrder.orderType === "dine-in" &&
        state.currentOrder.table
      ) {
        delete state.tableOrders[state.currentOrder.table.tableNumber];
      }
    },

    setDeliveryCharge: (state, action) => {
      state.currentOrder.deliveryCharge = action.payload;
      state.currentOrder.total =
        state.currentOrder.subtotal +
        state.currentOrder.serviceCharge +
        state.currentOrder.deliveryCharge;
    },

    toggleServiceCharge: (state) => {
      if (state.currentOrder.orderType === "dine-in") {
        if (state.currentOrder.serviceCharge > 0) {
          // Turn off service charge
          state.currentOrder.serviceCharge = 0;
        } else {
          // Turn on service charge (10%)
          state.currentOrder.serviceCharge = state.currentOrder.subtotal * 0.1;
        }

        // Recalculate total
        state.currentOrder.total =
          state.currentOrder.subtotal +
          state.currentOrder.serviceCharge +
          state.currentOrder.deliveryCharge;

        // Save to table orders if it's a dine-in order with a table
        if (state.currentOrder.table) {
          state.tableOrders[state.currentOrder.table.tableNumber] = {
            ...state.currentOrder,
          };
        }
      }
    },

    // Mark items as printed for kitchen
    markItemsAsPrinted: (state) => {
      state.currentOrder.items.forEach((item) => {
        item.printed = true;
      });

      // Save to table orders if it's a dine-in order with a table
      if (
        state.currentOrder.orderType === "dine-in" &&
        state.currentOrder.table
      ) {
        state.tableOrders[state.currentOrder.table.tableNumber] = {
          ...state.currentOrder,
        };
      }
    },

    // Clear table after order is completed
    clearTableOrder: (state, action) => {
      const tableNumber = action.payload;
      delete state.tableOrders[tableNumber];

      // If the current order is for this table, clear it
      if (
        state.currentOrder.table &&
        state.currentOrder.table.tableNumber === tableNumber
      ) {
        state.currentOrder = {
          orderType: "dine-in",
          items: [],
          subtotal: 0,
          serviceCharge: 0,
          deliveryCharge: 0,
          total: 0,
          table: null,
          customer: null,
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Submit order
      .addCase(submitOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orderHistory.unshift(action.payload);

        // Clear table order if it's a dine-in order
        if (
          state.currentOrder.orderType === "dine-in" &&
          state.currentOrder.table
        ) {
          const tableNumber = state.currentOrder.table.tableNumber;
          delete state.tableOrders[tableNumber];
        }

        state.currentOrder = {
          orderType: state.currentOrder.orderType,
          items: [],
          subtotal: 0,
          serviceCharge: 0,
          deliveryCharge:
            state.currentOrder.orderType === "delivery" ? 5.99 : 0,
          total: 0,
          table: null,
          customer: null,
        };
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch orders
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orderHistory = action.payload;
      })
      // Update order status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.orderHistory.findIndex(
          (order) => order._id === action.payload._id
        );
        if (index !== -1) {
          state.orderHistory[index] = action.payload;
        }
      })
      // Fetch table orders
      .addCase(fetchTableOrders.fulfilled, (state, action) => {
        // Convert array to object with table numbers as keys
        action.payload.forEach((order) => {
          if (order.table) {
            state.tableOrders[order.table.tableNumber] = order;
          }
        });
      });
  },
});

export const {
  setOrderType,
  setTable,
  setCustomer,
  addToOrder,
  updateQuantity,
  removeFromOrder,
  clearOrder,
  setDeliveryCharge,
  toggleServiceCharge,
  markItemsAsPrinted,
  clearTableOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
