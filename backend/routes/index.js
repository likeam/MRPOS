import express from "express";
import menuRoutes from "./menu.js";
import orderRoutes from "./orders.js";
import reportRoutes from "./reports.js";
import tableRoutes from "./tables.js";

const router = express.Router();

// API routes
router.use("/menu", menuRoutes);
router.use("/orders", orderRoutes);
router.use("/reports", reportRoutes);
router.use("/tables", tableRoutes);

export default router;
