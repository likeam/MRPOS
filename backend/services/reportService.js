import Order from "../models/Order.js";
import Report from "../models/Report.js";

// Helper function to get date range for reports
const getDateRange = (baseDate, type) => {
  const date = new Date(baseDate);
  let start, end;

  switch (type) {
    case "daily":
      start = new Date(date.setHours(10, 0, 0, 0)); // 10 AM
      end = new Date(date);
      end.setDate(end.getDate() + 1);
      end.setHours(2, 0, 0, 0); // 2 AM next day
      break;
    case "weekly":
      const day = date.getDay();
      const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
      start = new Date(date.setDate(diff));
      start.setHours(10, 0, 0, 0);
      end = new Date(start);
      end.setDate(start.getDate() + 7);
      end.setHours(2, 0, 0, 0);
      break;
    case "monthly":
      start = new Date(date.getFullYear(), date.getMonth(), 1, 10, 0, 0, 0);
      end = new Date(date.getFullYear(), date.getMonth() + 1, 1, 2, 0, 0, 0);
      break;
    default:
      throw new Error("Invalid report type");
  }

  return { start, end };
};

export const generateDailyReport = async (date = new Date()) => {
  const { start, end } = getDateRange(date, "daily");

  const orders = await Order.find({
    createdAt: { $gte: start, $lte: end },
    status: "completed",
  }).populate("items.menuItem");

  return generateReportData(orders, "daily", start, end);
};

export const generateWeeklyReport = async (date = new Date()) => {
  const { start, end } = getDateRange(date, "weekly");

  const orders = await Order.find({
    createdAt: { $gte: start, $lte: end },
    status: "completed",
  }).populate("items.menuItem");

  return generateReportData(orders, "weekly", start, end);
};

export const generateMonthlyReport = async (date = new Date()) => {
  const { start, end } = getDateRange(date, "monthly");

  const orders = await Order.find({
    createdAt: { $gte: start, $lte: end },
    status: "completed",
  }).populate("items.menuItem");

  return generateReportData(orders, "monthly", start, end);
};

const generateReportData = (orders, reportType, startDate, endDate) => {
  let totalRevenue = 0;
  let totalOrders = orders.length;
  const menuItemSales = {};
  const orderTypeBreakdown = {
    dineIn: { orders: 0, revenue: 0 },
    takeaway: { orders: 0, revenue: 0 },
    delivery: { orders: 0, revenue: 0 },
  };

  // Process each order
  orders.forEach((order) => {
    totalRevenue += order.total;

    // Track order type breakdown
    if (orderTypeBreakdown[order.orderType]) {
      orderTypeBreakdown[order.orderType].orders += 1;
      orderTypeBreakdown[order.orderType].revenue += order.total;
    }

    // Track menu item sales
    order.items.forEach((item) => {
      const menuItemId = item.menuItem._id.toString();
      if (!menuItemSales[menuItemId]) {
        menuItemSales[menuItemId] = {
          menuItem: item.menuItem,
          quantity: 0,
          revenue: 0,
        };
      }

      menuItemSales[menuItemId].quantity += item.quantity;
      menuItemSales[menuItemId].revenue += item.price * item.quantity;
    });
  });

  // Convert menuItemSales object to array
  const menuItemSalesArray = Object.values(menuItemSales);

  return {
    reportType,
    startDate,
    endDate,
    totalOrders,
    totalRevenue,
    menuItemSales: menuItemSalesArray,
    orderTypeBreakdown,
  };
};
