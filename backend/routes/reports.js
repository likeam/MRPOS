import express from "express";
import {
  getReports,
  getMenuItemSales,
} from "../controllers/reportController.js";

const router = express.Router();

router.get("/", getReports);
router.get("/menu-items", getMenuItemSales);

export default router;
