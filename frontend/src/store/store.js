import { configureStore } from "@reduxjs/toolkit";
import menuReducer from "./slices/menuSlice";
import orderReducer from "./slices/orderSlice";
import uiReducer from "./slices/uiSlice";
import reportReducer from "./slices/reportSlice";
import tableReducer from "./slices/tableSlice";

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    order: orderReducer,
    ui: uiReducer,
    report: reportReducer,
    table: tableReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export default store;
