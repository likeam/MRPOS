// Database constants
export const DB_NAME = "restaurant_pos";
export const DB_URL = process.env.MONGODB_URI || "mongodb://localhost:27017";

// Order types
export const ORDER_TYPES = {
  DINE_IN: "dine-in",
  TAKEAWAY: "takeaway",
  DELIVERY: "delivery",
};

// Order statuses
export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PREPARING: "preparing",
  READY: "ready",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

// Table statuses
export const TABLE_STATUS = {
  AVAILABLE: "available",
  OCCUPIED: "occupied",
  RESERVED: "reserved",
};

// Report types
export const REPORT_TYPES = {
  DAILY: "daily",
  WEEKLY: "weekly",
  MONTHLY: "monthly",
};

// Default service charge percentage
export const SERVICE_CHARGE_PERCENT = 10;

export default {
  DB_NAME,
  DB_URL,
  ORDER_TYPES,
  ORDER_STATUS,
  TABLE_STATUS,
  REPORT_TYPES,
  SERVICE_CHARGE_PERCENT,
};
