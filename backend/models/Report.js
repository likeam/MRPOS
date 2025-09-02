import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reportType: {
      type: String,
      required: true,
      enum: ["daily", "weekly", "monthly"],
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    totalOrders: {
      type: Number,
      default: 0,
    },
    totalRevenue: {
      type: Number,
      default: 0,
    },
    menuItemSales: [
      {
        menuItem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "MenuItem",
        },
        quantity: Number,
        revenue: Number,
      },
    ],
    orderTypeBreakdown: {
      dineIn: {
        orders: Number,
        revenue: Number,
      },
      takeaway: {
        orders: Number,
        revenue: Number,
      },
      delivery: {
        orders: Number,
        revenue: Number,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
reportSchema.index({ reportType: 1, startDate: -1 });

export default mongoose.model("Report", reportSchema);
