import express from "express";
import {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getCategories,
  createCategory,
} from "../controllers/menuController.js";
import { validateMenuItem } from "../middleware/validation.js";

const router = express.Router();

// Menu item routes
router.get("/items", getMenuItems);
router.get("/items/:id", getMenuItem);
router.post("/items", validateMenuItem, createMenuItem);
router.put("/items/:id", validateMenuItem, updateMenuItem);
router.delete("/items/:id", deleteMenuItem);

// Category routes
router.get("/categories", getCategories);
router.post("/categories", createCategory);

export default router;
