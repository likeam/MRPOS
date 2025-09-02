import Order from "../models/Order.js";
import {
  generateDailyReport,
  generateWeeklyReport,
  generateMonthlyReport,
} from "../services/reportService.js";
import { REPORT_TYPES } from "../config/constants.js";

// Get sales reports
export const getReports = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    let report;

    switch (type) {
      case REPORT_TYPES.DAILY:
        report = await generateDailyReport(startDate);
        break;
      case REPORT_TYPES.WEEKLY:
        report = await generateWeeklyReport(startDate);
        break;
      case REPORT_TYPES.MONTHLY:
        report = await generateMonthlyReport(startDate);
        break;
      default:
        return res.status(400).json({ message: "Invalid report type" });
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get menu item sales report
export const getMenuItemSales = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const matchStage = {};
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const salesReport = await Order.aggregate([
      { $match: { status: "completed", ...matchStage } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItem",
          totalQuantity: { $sum: "$items.quantity" },
          totalRevenue: {
            $sum: { $multiply: ["$items.quantity", "$items.price"] },
          },
        },
      },
      {
        $lookup: {
          from: "menuitems",
          localField: "_id",
          foreignField: "_id",
          as: "menuItem",
        },
      },
      { $unwind: "$menuItem" },
      {
        $project: {
          _id: 0,
          menuItemId: "$_id",
          menuItemName: "$menuItem.name",
          category: "$menuItem.category",
          totalQuantity: 1,
          totalRevenue: 1,
        },
      },
      { $sort: { totalQuantity: -1 } },
    ]);

    res.json(salesReport);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
